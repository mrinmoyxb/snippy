import { and, eq } from "drizzle-orm";
import { db } from "../connections/connection.postgres.js";
import { urls } from "../db/schema.url.js";
import { AppError } from "../errors/errors.AppError.js";
import { redisClient as redis } from "../connections/connection.redis.js";

//! REDIS GET AND SET
export async function getCachedURLAndIncrementClicks(shortURL: string){
    const SCRIPT = `
        local originalURL = redis.call("GET", KEYS[1])
        if not originalURL then
            return nil
        end
        local clickCount = redis.call("INCR", KEYS[2])
        local streamEntryId = redis.call("XADD", KEYS[3], "*", 
                                        "shortCode", ARGV[1],
                                        "eventType", "click"
                                        )
        return { originalURL, tostring(clickCount), streamEntryId }
    `;

    const result = await redis.eval(SCRIPT, {
        keys: [
            `url:${shortURL}`,
            `clicks:${shortURL}`,
            "click_events"
        ],
        arguments: [shortURL]
    });
    if(!Array.isArray(result)){
        return null;
    }


    return result[0] as string | null;
}

export async function setCachedURLAndIncrementClicks(shortURL: string, originalURL: string, currentDBClicks: number){
    const SCRIPT = `
        redis.call("SET", KEYS[1], ARGV[1], "EX", ARGV[2])
        redis.call("SET", KEYS[2], ARGV[3], "NX")
        local clickCount = redis.call("INCR", KEYS[2])
        local streamEntryId = redis.call("XADD", KEYS[3], "*",
                                        "shortCode", ARGV[4],
                                        "eventType", "click"
                                        )
        return { tostring(clickCount), streamEntryId }
    `;
    return redis.eval(SCRIPT, {
        keys: [
            `url:${shortURL}`,
            `clicks:${shortURL}`,
            "click_events"
        ],
        arguments: [
            originalURL,
            "3600",
            String(currentDBClicks),
            shortURL
        ]
    });    
}

//! POSTGRES CALL 
export async function findShortURLByOriginalURL(originalURL: string, userId: number) {
    const [url] = await db.select({ shortURL: urls.code }).from(urls).where(
        and(
            eq(urls.originalURL, originalURL),
            eq(urls.userId, userId)
        )
    ).limit(1);

    return url ?? null;
}

export async function findOriginalURLByShortURL(shortURL: string, userId: number) {
    const cachedURL = await redis.get(`url:${shortURL}`);
    if(cachedURL){
        return cachedURL;
    }

    const [url] = await db.select({ originalURL: urls.originalURL }).from(urls).where(
        and(
            eq(urls.code, shortURL),
            eq(urls.userId, userId)
        )
    ).limit(1);
    if(url){
        await redis.set(`url:${shortURL}`, url.originalURL, {EX: 3600});
    }

    return url ?? null;
}

export async function redirectShortURL(shortURL: string){
    let originalURL = await getCachedURLAndIncrementClicks(shortURL);

    if(!originalURL){
        const [url] = await db.select({originalURL: urls.originalURL, clicks: urls.clicks})
            .from(urls)
            .where(eq(urls.code, shortURL))
            .limit(1)
        if(!url){
            throw new AppError("url not found", 404);
        }

        originalURL = url.originalURL;
        await setCachedURLAndIncrementClicks(shortURL, originalURL, url.clicks);
    }

    return originalURL;
}

export async function createNewShortURL(originalURL: string, shortURL: string, description: string | undefined, userId: number) {
    const [inserted] = await db.insert(urls)
        .values({
            userId,
            originalURL,
            code: shortURL,
            description
        })
        .onConflictDoNothing({
            target: [urls.userId, urls.originalURL]
        })
        .returning({ shortURL: urls.code });

    if (inserted) {
        return inserted;
    }

    const [existing] = await db.select({ shortURL: urls.code }).from(urls)
        .where(
            and(
                eq(urls.userId, userId),
                eq(urls.originalURL, originalURL)
            )
        )
        .limit(1);

    if (!existing) {
        throw new AppError("failed to create short URL", 500);
    }

    return existing;
}