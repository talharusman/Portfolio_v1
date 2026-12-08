/**
 * End-to-end check against a throwaway in-memory MongoDB (no .env needed):
 * seed, sign in, read, save valid and invalid edits, and project CRUD.
 *   npm run smoke
 */
import bcrypt from "bcryptjs";
import { readFileSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { MongoMemoryServer } from "mongodb-memory-server";
import { createApp } from "../app.js";
import { loadConfig } from "../config.js";
import { connectDb, disconnectDb } from "../db.js";
import { seed } from "./seed.js";

const mongo = await MongoMemoryServer.create();
const password = "correct horse battery staple";
const config = loadConfig({
  MONGODB_URI: mongo.getUri("portfolio"),
  ADMIN_EMAIL: "admin@example.com",
  ADMIN_PASSWORD_HASH: await bcrypt.hash(password, 10),
  JWT_SECRET: "x".repeat(40),
  REVALIDATE_SECRET: "y".repeat(20),
  FRONTEND_URL: "http://127.0.0.1:9", // nothing listens: revalidation must fail gracefully
});
await connectDb(config.MONGODB_URI);
const content = JSON.parse(readFileSync(new URL("../../seed/content.json", import.meta.url), "utf8"));
const seeded = await seed(content, false);
const server = createApp(config).listen(0);
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;

let failures = 0;
const check = (name: string, ok: boolean, detail?: unknown) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok || detail === undefined ? "" : `  ${JSON.stringify(detail)}`}`);
  if (!ok) failures++;
};
const call = async (method: string, path: string, body?: unknown, token?: string) => {
  const res = await fetch(base + path, {
    method,
    headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: res.status, json: (await res.json()) as any };
};

try {
  check("seed inserts 8 sections and 6 projects", seeded.sections === 8 && seeded.projects === 6, seeded);
  check("re-seed without --force changes nothing", JSON.stringify(await seed(content, false)) === JSON.stringify({ sections: 0, projects: 0 }));

  const health = await call("GET", "/health");
  check("health reports db connected", health.json.db === "connected", health.json);

  const all = await call("GET", "/content");
  check("public content has every section", all.json.missing.length === 0 && all.json.profile.name === content.profile.name, all.json.missing);
  check("public content has projects in order", all.json.projects[0].slug === content.projects[0].slug && all.json.projects.length === 6);

  check("write without token is rejected", (await call("PUT", "/sections/home", { data: content.home })).status === 401);
  check("wrong password is rejected", (await call("POST", "/auth/login", { email: "admin@example.com", password: "nope" })).status === 401);
  const login = await call("POST", "/auth/login", { email: "ADMIN@example.com", password });
  const token = login.json.token as string;
  check("correct login returns a token", login.status === 200 && typeof token === "string");
  check("forged token is rejected", (await call("GET", "/auth/me", undefined, token.slice(0, -2) + "xx")).status === 401);
  check("me returns the admin email", (await call("GET", "/auth/me", undefined, token)).json.email === "admin@example.com");

  const home = structuredClone(content.home);
  home.hero.headline = "Edited headline";
  const saved = await call("PUT", "/sections/home", { data: home }, token);
  check("valid section save succeeds", saved.status === 200 && saved.json.data.hero.headline === "Edited headline", saved.json);
  check("failed revalidation is reported, not fatal", saved.json.revalidated === false);
  check("edit is visible in public content", (await call("GET", "/content")).json.home.hero.headline === "Edited headline");

  const bad = structuredClone(content.profile);
  bad.email = "not-an-email";
  bad.extra = "typo field";
  const rejected = await call("PUT", "/sections/profile", { data: bad }, token);
  check("invalid section save is rejected with field paths", rejected.status === 422 && rejected.json.issues.some((i: any) => i.path === "email"), rejected.json);
  check("unknown section is 404", (await call("PUT", "/sections/nope", { data: {} }, token)).status === 404);

  const newProject = { ...structuredClone(content.projects[0]), slug: "smoke-test-project", title: "Smoke Test Project" };
  check("create project succeeds", (await call("POST", "/projects", { data: newProject }, token)).status === 201);
  check("duplicate slug is rejected", (await call("POST", "/projects", { data: newProject }, token)).status === 409);
  check("new project is last", (await call("GET", "/content")).json.projects.at(-1).slug === "smoke-test-project");
  const renamed = { ...newProject, slug: "smoke-renamed" };
  check("rename project slug succeeds", (await call("PUT", "/projects/smoke-test-project", { data: renamed }, token)).status === 200);
  check("old slug is gone", (await call("GET", "/projects/smoke-test-project")).status === 404);
  const invalidProject = { ...renamed, filters: ["nonsense"] };
  check("invalid project is rejected", (await call("PUT", "/projects/smoke-renamed", { data: invalidProject }, token)).status === 422);
  check("delete project succeeds", (await call("DELETE", "/projects/smoke-renamed", undefined, token)).status === 200);
  check("projects back to 6", (await call("GET", "/projects")).json.length === 6);

  const order = (await call("GET", "/projects")).json.map((p: any) => p.slug).reverse();
  await call("PUT", "/projects", { slugs: order }, token);
  check("reorder projects works", (await call("GET", "/projects")).json[0].slug === order[0]);

  let limited = false;
  for (let i = 0; i < 12; i++) {
    if ((await call("POST", "/auth/login", { email: "x@example.com", password: "wrong" })).status === 429) limited = true;
  }
  check("login is rate limited", limited);
} finally {
  server.close();
  await disconnectDb();
  await mongo.stop();
}
console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
