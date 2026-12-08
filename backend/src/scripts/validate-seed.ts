/** Checks seed/content.json against the schemas without touching the database. */
import { readFileSync } from "node:fs";
import { validateSeed } from "./seed.js";

const content = JSON.parse(readFileSync(new URL("../../seed/content.json", import.meta.url), "utf8"));
const { problems, projects } = validateSeed(content);
if (problems.length) {
  console.error(`Seed file has ${problems.length} problem(s):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`Seed file is valid: all sections and ${projects.length} projects.`);
