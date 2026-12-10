import { db } from "../connections/connection.postgres.js";
import { processedStreamsEvents } from "../db/schema.stream.js";
import { urls } from "../db/schema.url.js";
import { eq, sql } from "drizzle-orm";
import { AppError } from "../errors/errors.AppError.js";

export async function processEvents(streamName: string, streamEntryId: string, shortURL: string){
    await db.transaction(async (tx)=>{
        const [newEvent] = await tx.insert(processedStreamsEvents)
        .values({streamName: streamName, streamEntryId: streamEntryId})
        .onConflictDoNothing()
        .returning({ id: processedStreamsEvents.id});

        if(!newEvent){
            return {
                processed: false,
                duplicated: true
            }
        }

        const [updatedURL] = await tx.update(urls)
            .set({clicks: sql`${urls.clicks} + 1`})
            .where(eq(urls.code, shortURL)).returning({id: urls.id});
        
        if(!updatedURL){
            throw new AppError(`url not found: ${shortURL}`, 404);
        }

        return {
            processed: true,
            duplicated: false
        };
    });
}       