import { z } from "zod";

/*
 * Validation for every editable section and for projects. These mirror the
 * TypeScript shapes in the site's src/data files exactly (strict objects: an
 * unknown or misspelled field is rejected), so nothing the admin saves can
 * break a page. Keep them in step with src/data when a shape changes.
 */

const text = z.string().trim().min(1, "Required");
const optionalText = z.string().trim().min(1).optional();
const textList = z.array(text);

/** Content the owner has not supplied yet; the site shows a "To be added" note. */
const todo = z.strictObject({ todo: text });
const textOrTodo = z.union([text, todo]);
const listOrTodo = <T extends z.ZodType>(item: T) => z.union([z.array(item), todo]);

const url = z.url({ protocol: /^https?$/, message: "Use a full https:// address" });
const link = z.strictObject({ label: text, href: url });

// ---------- sections ----------

const profile = z.strictObject({
  name: text,
  role: text,
  education: text,
  location: text,
  email: z.email(),
  availability: z.string().trim().min(1).nullable(),
  links: z.array(link),
});

const home = z.strictObject({
  hero: z.strictObject({
    label: text,
    headline: text,
    description: text,
    focus: text,
    actions: z.strictObject({ projects: text, contact: text, resume: text }),
    metadata: z.strictObject({ availability: text, location: text, focus: text }),
  }),
  overview: z.array(z.strictObject({ title: text, description: text })).min(1),
  copy: z.strictObject({
    overviewHeading: text,
    tickerHeading: text,
    capabilities: z.strictObject({ label: text, headline: text, emphasis: text, description: text }),
    contact: z.strictObject({
      label: text,
      primaryAction: text,
      secondaryAction: text,
      emailLabel: text,
      writeEmailAction: text,
      copyEmailAction: text,
      copiedEmailAction: text,
      failedEmailAction: text,
      openLinkAction: text,
    }),
  }),
  cta: z.strictObject({ headline: text, emphasis: text, description: text }),
});

const about = z.strictObject({
  hero: z.strictObject({ label: text, headline: text, intro: text }),
  background: z.strictObject({
    paragraphs: textList.min(2, "Keep at least two paragraphs (the page uses both)"),
    facts: z.array(z.strictObject({ term: text, detail: text })),
  }),
  philosophy: z
    .array(z.strictObject({ title: text, text: text }))
    .min(4, "Keep at least four principles (the pages reference the fourth)"),
  interests: textList,
  beyond: z.array(z.strictObject({ kind: text, title: text, context: text })),
});

const navigation = z.array(
  z.strictObject({ label: text, href: z.string().regex(/^\/[a-z0-9\-/]*$/, "Use a site path such as /about") }),
);

const resume = z.strictObject({
  file: z.strictObject({ publicPath: z.string().regex(/^\//, "Use a path under /public, e.g. /resume/resume.pdf"), downloadName: text }),
  summary: text,
  education: z.strictObject({
    degree: text,
    school: text,
    location: text,
    period: text,
    coursework: textList,
  }),
  skills: z.array(z.strictObject({ group: text, items: textList })),
  projects: z.array(
    z.strictObject({
      title: text,
      period: text,
      stack: textList,
      bullets: textList,
      caseStudySlug: optionalText,
    }),
  ),
});

const experienceEntry = z.strictObject({
  organization: text,
  position: text,
  period: optionalText,
  location: optionalText,
  summary: text,
  responsibilities: listOrTodo(text).optional(),
  technologies: textList.optional(),
  contributions: listOrTodo(text),
});

const experience = z.strictObject({
  technicalExperience: z.array(experienceEntry),
  leadership: z.array(experienceEntry),
  achievements: z.array(z.strictObject({ title: text, context: text })),
});

const expertise = z
  .array(z.strictObject({ title: text, items: textList.min(1), description: text }))
  .min(1);

const skills = z.array(
  z.strictObject({
    id: z.string().regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and dashes"),
    title: text,
    description: text,
    skills: z.array(z.strictObject({ name: text, aliases: textList.optional() })),
  }),
);

export const sectionSchemas = {
  profile,
  home,
  about,
  navigation,
  resume,
  experience,
  expertise,
  skills,
} as const;

export type SectionKey = keyof typeof sectionSchemas;
export const sectionKeyList = Object.keys(sectionSchemas) as SectionKey[];
export const isSectionKey = (key: string): key is SectionKey => key in sectionSchemas;

// ---------- projects ----------

export const filterIds = ["ai-ml", "full-stack", "backend", "deep-learning", "research"] as const;

export const projectSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase words joined by dashes, e.g. my-new-project"),
  title: text,
  category: text,
  filters: z.array(z.enum(filterIds)).min(1, "Pick at least one filter"),
  disciplines: z.array(z.enum(["AI", "Full-stack"])).min(1, "Pick at least one discipline"),
  summary: text,
  stack: textList.min(1),
  highlights: textList,
  featured: z.boolean().optional(),
  image: z.string().regex(/^\//, "Use a path under /public").optional(),
  repoUrl: url.optional(),
  liveUrl: url.optional(),
  caseStudy: z.strictObject({
    problem: z.strictObject({ statement: text, importance: textOrTodo, limitations: textOrTodo }),
    solution: z.strictObject({ summary: text, points: textList }),
    contribution: textOrTodo,
    architecture: z.strictObject({
      status: z.enum(["draft", "confirmed"]),
      caption: text,
      layers: z
        .array(
          z.strictObject({
            label: text,
            nodes: z.array(z.strictObject({ name: text, detail: optionalText })).min(1),
          }),
        )
        .min(1),
    }),
    implementation: z.array(z.strictObject({ title: text, technologies: textList, role: text })),
    challenges: listOrTodo(z.strictObject({ title: text, body: text })),
    results: listOrTodo(text),
    learnings: listOrTodo(text),
    gallery: z.array(
      z.strictObject({
        src: z.string().regex(/^\//, "Use a path under /public").optional(),
        alt: text,
        caption: text,
      }),
    ),
  }),
});

export type ProjectData = z.infer<typeof projectSchema>;

/** Readable "field.path: message" list for the admin panel. */
export function formatIssues(error: z.ZodError) {
  return error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));
}
