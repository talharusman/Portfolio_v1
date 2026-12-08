import { Router } from "express";
import { requireAdmin } from "../auth.js";
import type { Config } from "../config.js";
import { Project } from "../models/Project.js";
import { Section } from "../models/Section.js";
import { revalidateSite } from "../revalidate.js";
import { formatIssues, isSectionKey, sectionKeyList, sectionSchemas } from "../schemas.js";

export function contentRouter(config: Config) {
  const router = Router();

  /** Everything the site renders, in one response (public, read-only). */
  router.get("/content", async (_req, res) => {
    const [sections, projects] = await Promise.all([
      Section.find({ key: { $in: sectionKeyList } }).lean(),
      Project.find().sort({ order: 1, createdAt: 1 }).lean(),
    ]);
    const content: Record<string, unknown> = {};
    for (const section of sections) content[section.key] = section.data;
    const missing = sectionKeyList.filter((key) => !(key in content));
    res.set("Cache-Control", "no-store");
    res.json({ ...content, projects: projects.map((p) => p.data), missing });
  });

  router.get("/sections", requireAdmin(config), async (_req, res) => {
    const sections = await Section.find({ key: { $in: sectionKeyList } }, { key: 1, updatedAt: 1 }).lean();
    res.json(
      sectionKeyList.map((key) => ({
        key,
        updatedAt: sections.find((s) => s.key === key)?.updatedAt ?? null,
      })),
    );
  });

  router.get("/sections/:key", requireAdmin(config), async (req, res) => {
    const key = String(req.params.key);
    if (!isSectionKey(key)) return res.status(404).json({ error: "Unknown section." });
    const section = await Section.findOne({ key }).lean();
    if (!section) return res.status(404).json({ error: "This section has not been seeded yet." });
    res.json({ key, data: section.data, updatedAt: section.updatedAt });
  });

  router.put("/sections/:key", requireAdmin(config), async (req, res) => {
    const key = String(req.params.key);
    if (!isSectionKey(key)) return res.status(404).json({ error: "Unknown section." });
    const parsed = sectionSchemas[key].safeParse(req.body?.data);
    if (!parsed.success) {
      return res.status(422).json({ error: "Some fields need fixing.", issues: formatIssues(parsed.error) });
    }
    const section = await Section.findOneAndUpdate(
      { key },
      { $set: { data: parsed.data } },
      { upsert: true, returnDocument: "after" },
    ).lean();
    const revalidated = await revalidateSite(config);
    res.json({ key, data: section?.data, updatedAt: section?.updatedAt, revalidated });
  });

  return router;
}
