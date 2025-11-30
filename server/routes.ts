import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "./db.js";
import { users, trips, tripPlaces, insertUserSchema, insertTripSchema, insertTripPlaceSchema } from "../shared/schema.js";
import { setupAuth } from "./auth.js";
import { eq, desc } from "drizzle-orm";

export function registerRoutes(app: Express): Server {
    setupAuth(app);

    // Auth Routes
    app.post("/api/register", async (req, res, next) => {
        try {
            const result = insertUserSchema.safeParse(req.body);
            if (!result.success) {
                return res.status(400).json(result.error);
            }

            const [user] = await db.insert(users).values(result.data).returning();

            req.login(user, (err) => {
                if (err) return next(err);
                res.json(user);
            });
        } catch (error: any) {
            // Handle duplicate email error
            if (error.code === '23505') {
                return res.status(400).json({ message: "Email already exists" });
            }
            next(error);
        }
    });

    // Trip Routes
    app.get("/api/trips", async (req, res) => {
        if (!req.isAuthenticated()) return res.sendStatus(401);

        const userTrips = await db
            .select()
            .from(trips)
            .where(eq(trips.userId, (req.user as any).id))
            .orderBy(desc(trips.createdAt));

        res.json(userTrips);
    });

    app.post("/api/trips", async (req, res) => {
        if (!req.isAuthenticated()) return res.sendStatus(401);

        const result = insertTripSchema.safeParse({
            ...req.body,
            userId: (req.user as any).id,
        });

        if (!result.success) {
            return res.status(400).json(result.error);
        }

        const [trip] = await db.insert(trips).values(result.data).returning();
        res.json(trip);
    });

    app.get("/api/trips/:id", async (req, res) => {
        if (!req.isAuthenticated()) return res.sendStatus(401);

        const [trip] = await db
            .select()
            .from(trips)
            .where(eq(trips.id, parseInt(req.params.id)))
            .limit(1);

        if (!trip) return res.sendStatus(404);

        // Check ownership or visibility (simple check for now)
        if (trip.userId !== (req.user as any).id && trip.visibility === 'private') {
            return res.sendStatus(403);
        }

        res.json(trip);
    });

    app.get("/api/trips/:id/places", async (req, res) => {
        if (!req.isAuthenticated()) return res.sendStatus(401);

        // TODO: Check access permission
        const places = await db
            .select()
            .from(tripPlaces)
            .where(eq(tripPlaces.tripId, parseInt(req.params.id)))
            .orderBy(tripPlaces.order);

        res.json(places);
    });

    app.post("/api/trips/:id/places", async (req, res) => {
        if (!req.isAuthenticated()) return res.sendStatus(401);

        const result = insertTripPlaceSchema.safeParse({
            ...req.body,
            tripId: parseInt(req.params.id),
        });

        if (!result.success) {
            return res.status(400).json(result.error);
        }

        const [place] = await db.insert(tripPlaces).values(result.data).returning();
        res.json(place);
    });

    const httpServer = createServer(app);
    return httpServer;
}
