import { integer, pgTable, serial, text, timestamp, varchar, uniqueIndex } from "drizzle-orm/pg-core";
import { users } from "./schema.user.js";

export const urls = pgTable("urls", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    code: varchar("code", { length: 7 }).notNull().unique(),
    originalURL: text("original_url").notNull(),
    description: varchar("description", { length: 250 }),
    clicks: integer("clicks").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => {
    return [
        uniqueIndex("user_original_url_idx")
            .on(table.userId, table.originalURL)
    ]
});



