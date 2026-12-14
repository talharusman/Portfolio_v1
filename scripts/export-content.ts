/**
 * Writes the site's current content (src/data) to backend/seed/content.json,
 * which `npm run seed` in backend/ loads into MongoDB.
 *
 * Run from the repository root:  npm run content:export
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { staticContent } from "@/data/site-content";



const out = resolve(process.cwd(), "backend/seed/content.json");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `${JSON.stringify(staticContent, null, 2)}\n`, "utf8");
console.log(`Wrote ${out}`);
