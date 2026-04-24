import {pgTable, text, timestamp, uuid} from 'drizzle-orm/pg-core';
import {relations } from 'drizzle-orm';

//key=column, value=constraints
export const users = pgTable("users", {
    id: text("id").primaryKey(),
    email: text("email").notNull().unique(),
    name: text("name"),
    imageUrl: text("image_url"),
    createdAt: timestamp("created_at", {mode: "date"}).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {mode: "date"}).notNull().defaultNow()
})