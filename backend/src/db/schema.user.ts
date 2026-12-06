import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    name: varchar("name", {length: 64}).notNull(),
    email: varchar("email", { length: 254}).notNull().unique(),
    hashPassword: text("hash_password").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true}).notNull().defaultNow()
});


