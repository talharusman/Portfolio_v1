import bcrypt from "bcryptjs";
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { Config } from "./config.js";

const TOKEN_TTL_SECONDS = 8 * 60 * 60; // one working day

/** Checks the single admin account from .env. Same response for wrong email or password. */
export async function verifyAdmin(config: Config, email: string, password: string) {
  const emailMatches = email.trim().toLowerCase() === config.ADMIN_EMAIL.toLowerCase();
  // Always run bcrypt so a wrong email takes as long as a wrong password.
  const passwordMatches = await bcrypt.compare(password, config.ADMIN_PASSWORD_HASH);
  return emailMatches && passwordMatches;
}

export function issueToken(config: Config) {
  const token = jwt.sign({ sub: config.ADMIN_EMAIL, role: "admin" }, config.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: TOKEN_TTL_SECONDS,
  });
  return { token, expiresAt: new Date(Date.now() + TOKEN_TTL_SECONDS * 1000).toISOString() };
}

export function requireAdmin(config: Config) {
  return (req: Request, res: Response, next: NextFunction) => {
    const header = req.get("authorization") ?? "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : "";
    if (!token) return res.status(401).json({ error: "Sign in to continue." });
    try {
      const payload = jwt.verify(token, config.JWT_SECRET, { algorithms: ["HS256"] });
      if (typeof payload === "string" || payload.role !== "admin") throw new Error("bad role");
      res.locals.admin = payload.sub;
      next();
    } catch {
      res.status(401).json({ error: "Your session has expired. Sign in again." });
    }
  };
}
