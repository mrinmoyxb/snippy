import { serial, varchar, pgTable, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const processedStreamsEvents = pgTable("processed_streams_events", {
    id: serial("id").primaryKey(),
    streamName: varchar("stream_name", { length: 250 }).notNull(),
    streamEntryId: varchar("stream_entry_id", { length: 64 }).notNull(),
    processedAt: timestamp("processed_at", { withTimezone: true }).notNull().defaultNow()
}, (table)=>{
    return [
        uniqueIndex("unique_stream_event")
            .on(table.streamName, table.streamEntryId)
    ]
});