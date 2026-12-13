import { getProject, sortedProjects } from "@/lib/data/projects";
import { SITE } from "@/lib/data/site";
import type { Project } from "@/types/project";

// No database: content comes from lib/data/projects.ts and lib/data/site.ts.
export async function getProjects(): Promise<Project[]> { return sortedProjects(); }
export async function getProjectBySlug(slug: string): Promise<Project | undefined> { return getProject(slug); }
export async function getSiteSettings() { return SITE; }
