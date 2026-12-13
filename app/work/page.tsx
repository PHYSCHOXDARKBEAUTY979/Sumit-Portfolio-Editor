import type { Metadata } from "next";
import WorkGrid from "@/components/portfolio/WorkGrid";
import { sortedProjects } from "@/lib/data/projects";

export const metadata: Metadata = { title: "Work", description: "Selected video editing projects by Sumit Mitra.", alternates: { canonical: "/work" } };

export default function WorkPage() {
  return (
    <main className="mx-auto w-[min(1280px,100%-40px)] pb-24 pt-36">
      <p className="eyebrow">Selected Work</p>
      <h1 className="mb-12 mt-3.5 font-display text-[clamp(2.6rem,8vw,6rem)] leading-none">All projects</h1>
      <WorkGrid projects={sortedProjects()} />
    </main>
  );
}
