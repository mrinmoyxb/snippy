import { serial, varchar, integer, pgTable, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const streams = pgTable("streams", {
    id: serial("id").primaryKey(),
    streamName: varchar("stream_name", {length: 250}).notNull(),
    streamEntryId: integer("stream_entry_id").notNull(),
    processedAt: timestamp("processed_at", { withTimezone: true}).notNull()
}, (table)=>{
    return [
        uniqueIndex("unique_stream_event")
            .on(table.streamName, table.streamEntryId)
    ]
});