import { db } from "../connections/connection.postgres.js";
import { processedStreamsEvents } from "../db/schema.stream.js";
import { urls } from "../db/schema.url.js";
import { eq, sql } from "drizzle-orm";
import { AppError } from "../errors/errors.AppError.js";
import { publishDashboardUpdate } from "../dashboard/dashboard.publisher.js";

export async function processEvents(streamName: string, streamEntryId: string, shortURL: string) {
    const result = await db.transaction(async (tx) => {
        const [newEvent] = await tx.insert(processedStreamsEvents)
            .values({ streamName: streamName, streamEntryId: streamEntryId })
            .onConflictDoNothing()
            .returning({ id: processedStreamsEvents.id });

        if (!newEvent) {
            return {
                processed: false,
                duplicated: true
            }
        }

        const [updatedURL] = await tx.update(urls)
            .set({ clicks: sql`${urls.clicks} + 1` })
            .where(eq(urls.code, shortURL))
            .returning({ id: urls.id, userId: urls.userId });

        if (!updatedURL) {
            throw new AppError(`url not found: ${shortURL}`, 404);
        }

        return {
            processed: true,
            duplicated: false,
            userId: updatedURL.userId
        };
    });

    if (result.processed) {
        try {
            await publishDashboardUpdate(result.userId!);
        } catch (error) {
            console.error("Failed to publish dashboard update:", error);
        }
    }

    return result;
}       