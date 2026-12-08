import { about } from "@/data/about";
import { achievements, leadership, technicalExperience } from "@/data/experience";
import { expertise } from "@/data/expertise";
import { home } from "@/data/home";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { resume } from "@/data/resume";
import { skillDomains } from "@/data/skills";

/**
 * Everything the site renders, in one object. The files in src/data are the
 * defaults: they seed MongoDB (scripts/export-content.ts) and are used when the
 * backend is unreachable. At runtime the site reads the backend's copy
 * (src/lib/content.ts), which the admin panel edits.
 *
 * Each top-level key except `projects` is one editable "section" in the backend.
 */
export const staticContent = {
  profile,
  home,
  about,
  navigation,
  resume,
  experience: { technicalExperience, leadership, achievements },
  expertise,
  skills: skillDomains,
  projects,
};

export type SiteContent = typeof staticContent;
export type SectionKey = Exclude<keyof SiteContent, "projects">;

export const sectionKeys = Object.keys(staticContent).filter(
  (key) => key !== "projects",
) as SectionKey[];
