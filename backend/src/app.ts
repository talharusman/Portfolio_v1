import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import helmet from "helmet";
import mongoose from "mongoose";
import type { Config } from "./config.js";
import { authRouter } from "./routes/auth.js";
import { contentRouter } from "./routes/content.js";
import { projectsRouter } from "./routes/projects.js";

export function createApp(config: Config) {
  const app = express();
  const origins = config.FRONTEND_ORIGIN.split(",").map((o) => o.trim()).filter(Boolean);

  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use(helmet());
  app.use(cors({ origin: origins, methods: ["GET", "POST", "PUT", "DELETE"], allowedHeaders: ["Content-Type", "Authorization"] }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, db: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
  });
  app.use("/api/auth", authRouter(config));
  app.use("/api", contentRouter(config));
  app.use("/api/projects", projectsRouter(config));

  app.use((_req, res) => res.status(404).json({ error: "Not found." }));
  // Express 5 forwards async errors here.
  app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(error);
    res.status(500).json({ error: "Something went wrong on the server." });
  });

  return app;
}
