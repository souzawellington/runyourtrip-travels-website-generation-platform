import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    email: text("email").notNull().unique(),
    name: text("name"),
    avatar: text("avatar"),
    plan: text("plan").default("free"),
    googleId: text("google_id"),
    createdAt: timestamp("created_at").defaultNow(),
});

export const trips = pgTable("trips", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull(),
    title: text("title").notNull(),
    destinations: jsonb("destinations").$type<string[]>(),
    startDate: timestamp("start_date"),
    endDate: timestamp("end_date"),
    budget: integer("budget"),
    visibility: text("visibility").default("private"),
    status: text("status").default("planning"),
    createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users);
export const selectUserSchema = createInsertSchema(users);
export const insertTripSchema = createInsertSchema(trips);
export const selectTripSchema = createInsertSchema(trips);

export type User = z.infer<typeof selectUserSchema>;
export type NewUser = z.infer<typeof insertUserSchema>;
export type Trip = z.infer<typeof selectTripSchema>;
export type NewTrip = z.infer<typeof insertTripSchema>;
