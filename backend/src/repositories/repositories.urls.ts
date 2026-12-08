import { and, eq, sql } from "drizzle-orm";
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
    const cachedURL = await redis.get(`url:${userId}:${shortURL}`);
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
        await redis.set(`url:${userId}:${shortURL}`, url.originalURL, {EX: 3600});
    }
    
    return url ?? null;
}

export async function redirectShortURL(shortURL: string) {
    const [url] = await db
        .update(urls)
        .set({ clicks: sql`${urls.clicks}+1` })
        .where(eq(urls.code, shortURL))
        .returning({ originalURL: urls.originalURL });
    if (!url) {
        throw new AppError("url not found", 404);
    }

    return url ?? null;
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