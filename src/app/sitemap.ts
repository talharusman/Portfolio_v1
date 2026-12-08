import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/content";
import { siteUrl } from "@/lib/site";

const routes = ["", "/about", "/projects", "/skills", "/experience", "/resume", "/contact"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await getSiteContent();
  return [
    ...routes.map((route) => ({ url: `${siteUrl}${route}` })),
    ...projects.map((project) => ({ url: `${siteUrl}/projects/${project.slug}` })),
  ];
}
