import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { issueToken, requireAdmin, verifyAdmin } from "../auth.js";
import type { Config } from "../config.js";

const loginBody = z.object({ email: z.string().max(254), password: z.string().min(1).max(200) });

export function authRouter(config: Config) {
  const router = Router();

  // Slow down password guessing: 10 attempts per 15 minutes per address.
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many sign-in attempts. Wait 15 minutes and try again." },
  });

  router.post("/login", loginLimiter, async (req, res) => {
    const body = loginBody.safeParse(req.body);
    if (!body.success) return res.status(400).json({ error: "Enter your email and password." });
    const ok = await verifyAdmin(config, body.data.email, body.data.password);
    if (!ok) return res.status(401).json({ error: "Email or password is incorrect." });
    res.json(issueToken(config));
  });

  router.get("/me", requireAdmin(config), (_req, res) => {
    res.json({ email: res.locals.admin });
  });

  return router;
}
