/**
 * Try the backend without MongoDB Atlas: starts a throwaway in-memory MongoDB,
 * seeds it from seed/content.json and serves the API. Data is lost on exit.
 * For local testing only.   npm run dev:memory
 *
 * Optional env: PORT (4000), FRONTEND_URL / FRONTEND_ORIGIN (http://localhost:3000),
 * REVALIDATE_SECRET, DEV_ADMIN_EMAIL, DEV_ADMIN_PASSWORD.
 */
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { MongoMemoryServer } from "mongodb-memory-server";
import { createApp } from "../app.js";
import { loadConfig } from "../config.js";
import { connectDb } from "../db.js";
import { seed } from "./seed.js";

const email = process.env.DEV_ADMIN_EMAIL ?? "admin@example.com";
const password = process.env.DEV_ADMIN_PASSWORD ?? "local-dev-password";
const mongo = await MongoMemoryServer.create();
const config = loadConfig({
  ...process.env,
  MONGODB_URI: mongo.getUri("portfolio"),
  ADMIN_EMAIL: email,
  ADMIN_PASSWORD_HASH: await bcrypt.hash(password, 10),
  JWT_SECRET: process.env.JWT_SECRET ?? randomBytes(32).toString("hex"),
  REVALIDATE_SECRET: process.env.REVALIDATE_SECRET ?? "local-dev-revalidate-secret",
});
await connectDb(config.MONGODB_URI);
await seed(JSON.parse(readFileSync(new URL("../../seed/content.json", import.meta.url), "utf8")), false);
createApp(config).listen(config.PORT, () => {
  console.log(`In-memory backend on http://localhost:${config.PORT}  (admin: ${email} / ${password})`);
});
const stop = async () => {
  await mongo.stop();
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
