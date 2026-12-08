/**
 * Loads seed/content.json (written by `npm run content:export` in the site
 * folder) into MongoDB. Validates everything first. By default only fills in
 * sections and projects that are missing, so admin edits are never lost;
 * `npm run seed:force` overwrites everything with the seed file.
 */
import { readFileSync } from "node:fs";
import { loadConfig } from "../config.js";
import { connectDb, disconnectDb } from "../db.js";
import { Project } from "../models/Project.js";
import { Section } from "../models/Section.js";
import { formatIssues, projectSchema, sectionKeyList, sectionSchemas } from "../schemas.js";

export function validateSeed(content: Record<string, unknown>) {
  const problems: string[] = [];
  for (const key of sectionKeyList) {
    const parsed = sectionSchemas[key].safeParse(content[key]);
    if (!parsed.success) problems.push(...formatIssues(parsed.error).map((i) => `${key}.${i.path}: ${i.message}`));
  }
  const projects = Array.isArray(content.projects) ? content.projects : [];
  projects.forEach((project, index) => {
    const parsed = projectSchema.safeParse(project);
    if (!parsed.success) problems.push(...formatIssues(parsed.error).map((i) => `projects[${index}].${i.path}: ${i.message}`));
  });
  return { problems, projects };
}

export async function seed(content: Record<string, unknown>, force: boolean) {
  const { problems, projects } = validateSeed(content);
  if (problems.length) throw new Error(`Seed file is invalid:\n  ${problems.join("\n  ")}`);

  let sections = 0;
  for (const key of sectionKeyList) {
    if (!force && (await Section.exists({ key }))) continue;
    await Section.updateOne({ key }, { $set: { data: content[key] } }, { upsert: true });
    sections++;
  }
  let added = 0;
  for (const [order, project] of projects.entries()) {
    const slug = (project as { slug: string }).slug;
    if (!force && (await Project.exists({ slug }))) continue;
    await Project.updateOne({ slug }, { $set: { slug, order, data: project } }, { upsert: true });
    added++;
  }
  return { sections, projects: added };
}

// Run directly (not when imported by the smoke test).
if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/seed.ts")) {
  const config = loadConfig();
  const content = JSON.parse(readFileSync(new URL("../../seed/content.json", import.meta.url), "utf8"));
  await connectDb(config.MONGODB_URI);
  try {
    const result = await seed(content, process.argv.includes("--force"));
    console.log(`Seeded ${result.sections} section(s) and ${result.projects} project(s).`);
  } finally {
    await disconnectDb();
  }
}
