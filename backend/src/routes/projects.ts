import { Router } from "express";
import { z } from "zod";
import { requireAdmin } from "../auth.js";
import type { Config } from "../config.js";
import { Project } from "../models/Project.js";
import { revalidateSite } from "../revalidate.js";
import { formatIssues, projectSchema } from "../schemas.js";

export function projectsRouter(config: Config) {
  const router = Router();
  const admin = requireAdmin(config);

  router.get("/", async (_req, res) => {
    const projects = await Project.find().sort({ order: 1, createdAt: 1 }).lean();
    res.json(projects.map((p) => p.data));
  });

  router.get("/:slug", async (req, res) => {
    const project = await Project.findOne({ slug: String(req.params.slug) }).lean();
    if (!project) return res.status(404).json({ error: "Project not found." });
    res.json(project.data);
  });

  router.post("/", admin, async (req, res) => {
    const parsed = projectSchema.safeParse(req.body?.data);
    if (!parsed.success) {
      return res.status(422).json({ error: "Some fields need fixing.", issues: formatIssues(parsed.error) });
    }
    if (await Project.exists({ slug: parsed.data.slug })) {
      return res.status(409).json({ error: `A project with the slug "${parsed.data.slug}" already exists.` });
    }
    const last = await Project.findOne().sort({ order: -1 }).lean();
    await Project.create({ slug: parsed.data.slug, order: (last?.order ?? -1) + 1, data: parsed.data });
    const revalidated = await revalidateSite(config);
    res.status(201).json({ data: parsed.data, revalidated });
  });

  router.put("/:slug", admin, async (req, res) => {
    const parsed = projectSchema.safeParse(req.body?.data);
    if (!parsed.success) {
      return res.status(422).json({ error: "Some fields need fixing.", issues: formatIssues(parsed.error) });
    }
    const existing = await Project.findOne({ slug: String(req.params.slug) });
    if (!existing) return res.status(404).json({ error: "Project not found." });
    if (parsed.data.slug !== String(req.params.slug) && (await Project.exists({ slug: parsed.data.slug }))) {
      return res.status(409).json({ error: `A project with the slug "${parsed.data.slug}" already exists.` });
    }
    existing.slug = parsed.data.slug;
    existing.data = parsed.data;
    existing.markModified("data");
    await existing.save();
    const revalidated = await revalidateSite(config);
    res.json({ data: parsed.data, revalidated });
  });

  router.delete("/:slug", admin, async (req, res) => {
    const result = await Project.deleteOne({ slug: String(req.params.slug) });
    if (result.deletedCount === 0) return res.status(404).json({ error: "Project not found." });
    const revalidated = await revalidateSite(config);
    res.json({ deleted: String(req.params.slug), revalidated });
  });

  /** Set the order shown on the Projects page: body { slugs: [...] }. */
  router.put("/", admin, async (req, res) => {
    const body = z.object({ slugs: z.array(z.string()).min(1) }).safeParse(req.body);
    if (!body.success) return res.status(400).json({ error: "Send the full list of project slugs." });
    await Promise.all(body.data.slugs.map((slug, order) => Project.updateOne({ slug }, { $set: { order } })));
    const revalidated = await revalidateSite(config);
    res.json({ slugs: body.data.slugs, revalidated });
  });

  return router;
}
