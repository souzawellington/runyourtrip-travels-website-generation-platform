import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "./db";
import { users, trips } from "../shared/schema";

export function registerRoutes(app: Express): Server {
    // API Routes will go here
    app.get("/api/health", (req, res) => {
        res.json({ status: "ok" });
    });

    const httpServer = createServer(app);
    return httpServer;
}
