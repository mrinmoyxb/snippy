import { and, eq, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { urls } from "../db/schema.url.js";
import { AppError } from "../errors/errors.AppError.js";

export async function findShortURLByOriginalURL(originalURL: string, userId: number) {
    const url = await db.select({ shortURL: urls.code }).from(urls).where(
        and(
            eq(urls.originalURL, originalURL),
            eq(urls.userId, userId)
        )
    ).limit(1);
    if (!url) {
        throw new AppError("url not found", 404);
    }
    return url;
}

export async function findOriginalURLByShortURL(shortURL: string, userId: number) {
    const [url] = await db.select({ originalURL: urls.originalURL }).from(urls).where(
        and(
            eq(urls.code, shortURL),
            eq(urls.userId, userId)
        )
    ).limit(1);
    if (!url) {
        throw new AppError("url not found", 404);
    }
    return url;
}

export async function redirectShortURL(shortURL: string){
    const [url] = await db
        .update(urls)
        .set({clicks: sql`${urls.clicks}+1`})
        .where(eq(urls.code, shortURL))
        .returning({originalURL: urls.originalURL});
    if (!url) {
        throw new AppError("url not found", 404);
    }
    return url;
}

export async function createNewShortURL(originalURL: string, shortURL: string, description: string | undefined, userId: number) {
    const [url] = await db.insert(urls).values({
        userId: userId,
        code: shortURL,
        originalURL: originalURL,
        description: description
    }).returning({shortURL: urls.code});
    if (!url) {
        throw new AppError("failed to insert row", 400);
    }
    return url;
}