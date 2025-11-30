"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectTripPlaceSchema = exports.insertTripPlaceSchema = exports.selectTripSchema = exports.insertTripSchema = exports.selectUserSchema = exports.insertUserSchema = exports.tripPlaces = exports.trips = exports.users = void 0;
const pg_core_1 = require("drizzle-orm/pg-core");
const drizzle_zod_1 = require("drizzle-zod");
exports.users = (0, pg_core_1.pgTable)("users", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    email: (0, pg_core_1.text)("email").notNull().unique(),
    name: (0, pg_core_1.text)("name"),
    avatar: (0, pg_core_1.text)("avatar"),
    plan: (0, pg_core_1.text)("plan").default("free"),
    googleId: (0, pg_core_1.text)("google_id"),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
});
exports.trips = (0, pg_core_1.pgTable)("trips", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    userId: (0, pg_core_1.integer)("user_id").notNull(),
    title: (0, pg_core_1.text)("title").notNull(),
    destinations: (0, pg_core_1.jsonb)("destinations").$type(),
    startDate: (0, pg_core_1.timestamp)("start_date"),
    endDate: (0, pg_core_1.timestamp)("end_date"),
    budget: (0, pg_core_1.integer)("budget"),
    visibility: (0, pg_core_1.text)("visibility").default("private"),
    status: (0, pg_core_1.text)("status").default("planning"),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
});
exports.tripPlaces = (0, pg_core_1.pgTable)("trip_places", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    tripId: (0, pg_core_1.integer)("trip_id").notNull(),
    placeId: (0, pg_core_1.text)("place_id").notNull(),
    name: (0, pg_core_1.text)("name").notNull(),
    address: (0, pg_core_1.text)("address"),
    lat: (0, pg_core_1.doublePrecision)("lat"),
    lng: (0, pg_core_1.doublePrecision)("lng"),
    notes: (0, pg_core_1.text)("notes"),
    visitDate: (0, pg_core_1.timestamp)("visit_date"),
    order: (0, pg_core_1.integer)("order").default(0),
});
exports.insertUserSchema = (0, drizzle_zod_1.createInsertSchema)(exports.users);
exports.selectUserSchema = (0, drizzle_zod_1.createInsertSchema)(exports.users);
exports.insertTripSchema = (0, drizzle_zod_1.createInsertSchema)(exports.trips);
exports.selectTripSchema = (0, drizzle_zod_1.createInsertSchema)(exports.trips);
exports.insertTripPlaceSchema = (0, drizzle_zod_1.createInsertSchema)(exports.tripPlaces);
exports.selectTripPlaceSchema = (0, drizzle_zod_1.createInsertSchema)(exports.tripPlaces);
