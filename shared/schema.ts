import { pgTable, text, serial, integer, timestamp, jsonb, doublePrecision } from "drizzle-orm/pg-core";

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

export const tripPlaces = pgTable("trip_places", {
    id: serial("id").primaryKey(),
    tripId: integer("trip_id").notNull(),
    placeId: text("place_id").notNull(),
    name: text("name").notNull(),
    address: text("address"),
    lat: doublePrecision("lat"),
    lng: doublePrecision("lng"),
    notes: text("notes"),
    visitDate: timestamp("visit_date"),
    order: integer("order").default(0),
});

export const insertUserSchema = createInsertSchema(users);
export const selectUserSchema = createInsertSchema(users);
export const insertTripSchema = createInsertSchema(trips);
export const selectTripSchema = createInsertSchema(trips);
export const insertTripPlaceSchema = createInsertSchema(tripPlaces);
export const selectTripPlaceSchema = createInsertSchema(tripPlaces);

export type User = z.infer<typeof selectUserSchema>;
export type NewUser = z.infer<typeof insertUserSchema>;
export type Trip = z.infer<typeof selectTripSchema>;
export type NewTrip = z.infer<typeof insertTripSchema>;
export type TripPlace = z.infer<typeof selectTripPlaceSchema>;
export type NewTripPlace = z.infer<typeof insertTripPlaceSchema>;
