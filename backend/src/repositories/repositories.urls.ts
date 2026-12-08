import { and, eq } from "drizzle-orm";
import { db } from "../connections/connection.postgres.js";
import { urls } from "../db/schema.url.js";
import { AppError } from "../errors/errors.AppError.js";
import redis from "../connections/connection.redis.js";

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
        await redis.set(`url:{${shortURL}}`, url.originalURL, {EX: 3600});
    }
    return url ?? null;
}

export async function getCachedURLAndIncrementClicks(shortURL: string){
    const REDIRECT_SCRIPT = `
        local originalURL = redis.call("GET", KEYS[1])
        if not originalURL then
            return nil
        end
        redis.call("INCR", KEYS[2])
        return originalURL
    `
    const result = await redis.eval(REDIRECT_SCRIPT, {
        keys: [
            `url:{${shortURL}}`,
            `clicks:{${shortURL}}`
        ],
        arguments: []
    });
    return result as string | null;
}

export async function setCachedURLAndIncrementClicks(shortURL: string, originalURL: string){
    const REDIRECT_SCRIPT = `
        redis.call("SET", KEYS[1], ARGV[1], "EX", ARGV[2])
        redis.call("INCR", KEYS[2])
        return ARGV[1]
    `
    const result = await redis.eval(REDIRECT_SCRIPT, {
        keys: [
            `url:{${shortURL}}`,
            `clicks:{${shortURL}}`
        ],
        arguments: [
            originalURL,
            "3600"
        ]
    })

    return result as string;                
}

export async function redirect(shortURL: string){
    let originalURL = await getCachedURLAndIncrementClicks(shortURL);

    if(!originalURL){
        const [url] = await db.select({originalURL: urls.originalURL})
            .from(urls)
            .where(eq(urls.code, shortURL))
            .limit(1)
        if(!url){
            throw new AppError("url not found", 404);
        }
        originalURL = url.originalURL;
        await setCachedURLAndIncrementClicks(shortURL, originalURL);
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