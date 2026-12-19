import { cacheLife, cacheTag } from "next/cache";
import { mergeHomeContent } from "@/data/home";
import { sectionKeys, staticContent, type SiteContent } from "@/data/site-content";

/** Cache tag the backend invalidates (via /api/revalidate) after every admin save. */
export const CONTENT_TAG = "content";

/**
 * All site content. Reads the backend (BACKEND_URL) when it is configured and
 * reachable, and falls back to the files in src/data otherwise, section by
 * section, so the site always renders. Cached until the admin saves a change.
 */
export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);

  const backend = process.env.BACKEND_URL;
  if (!backend) {
    cacheLife("max");
    return staticContent;
  }

  try {
    const res = await fetch(new URL("/api/content", backend), {
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const remote = (await res.json()) as Partial<SiteContent>;

    const merged = { ...staticContent } as Record<string, unknown>;
    for (const key of sectionKeys) {
      if (remote[key] !== undefined) {
        merged[key] = key === "home" ? mergeHomeContent(remote[key]) : remote[key];
      }
    }
    // An empty project list from the backend is respected (the admin deleted them).
    if (Array.isArray(remote.projects)) merged.projects = remote.projects;
    // Live content stays cached until the admin saves (revalidateTag).
    cacheLife("days");
    return merged as SiteContent;
  } catch (error) {
    console.warn(`Content backend unavailable, using built-in content: ${(error as Error).message}`);
    // Only a short cache for the fallback, so the live content returns within
    // a minute of the backend coming back, without waiting for the next save.
    cacheLife({ stale: 30, revalidate: 60, expire: 300 });
    return staticContent;
  }
}

/** Project helpers that work on whichever content is live. */
export function findProject(content: SiteContent, slug: string) {
  return content.projects.find((project) => project.slug === slug);
}

export function adjacentProjects(content: SiteContent, slug: string) {
  const list = content.projects;
  const index = list.findIndex((project) => project.slug === slug);
  return {
    previous: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
  };
}
