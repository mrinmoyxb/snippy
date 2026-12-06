import { integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const urls = pgTable("urls", {
    id: serial("id").primaryKey(),
    code: varchar("code", { length: 12 }).notNull().unique(),
    originalURL: text("original_url").notNull(),
    description: varchar("description", { length: 250 }),
    clicks: integer("clicks").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
});

export type URLRow = typeof urls.$inferSelect;
export type NewURLRow = typeof urls.$inferInsert;
