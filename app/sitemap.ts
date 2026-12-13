import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/data/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const now = new Date();
  const pages = ["", "/work", "/services", "/about"].map((p) => ({ url: `${base}${p}`, lastModified: now, priority: p === "" ? 1 : 0.8 }));
  const projects = (await getProjects()).map((p) => ({ url: `${base}/work/${p.slug}`, lastModified: now, priority: 0.6 }));
  return [...pages, ...projects];
}
