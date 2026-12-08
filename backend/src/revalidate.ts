import type { Config } from "./config.js";

/**
 * Tells the Next.js site that content changed, so the next page view shows it.
 * Never throws: a failed call is reported back to the admin panel instead.
 */
export async function revalidateSite(config: Config): Promise<boolean> {
  try {
    const res = await fetch(new URL("/api/revalidate", config.FRONTEND_URL), {
      method: "POST",
      headers: { "x-revalidate-secret": config.REVALIDATE_SECRET },
      signal: AbortSignal.timeout(5000),
    });
    return res.ok;
  } catch (error) {
    console.warn("Site revalidation failed:", (error as Error).message);
    return false;
  }
}
