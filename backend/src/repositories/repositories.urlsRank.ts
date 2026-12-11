import { db } from "../connections/connection.postgres.js";
import { urls } from "../db/schema.url.js";
import { eq, desc } from "drizzle-orm";

export async function mostVisitedURLs(userId: number){
    const rankURLs = await db.select({code: urls.code, originalURL: urls.originalURL, count: urls.clicks})
        .from(urls)
        .where(eq(urls.userId, userId))
        .orderBy(desc(urls.clicks))
        .limit(10);

    return rankURLs;
}