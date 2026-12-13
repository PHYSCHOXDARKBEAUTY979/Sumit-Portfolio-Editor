"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProjectCard from "./ProjectCard";
import { CATEGORIES } from "@/lib/data/projects";
import type { Category, Project } from "@/types/project";

// Asymmetric editorial spans (md+). Full class strings so Tailwind can see them.
const SPANS = ["md:col-span-7", "md:col-span-5 md:mt-24", "md:col-span-6", "md:col-span-6", "md:col-span-5", "md:col-span-7"];

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [cat, setCat] = useState<Category | "all">("all");
  const list = cat === "all" ? projects : projects.filter((p) => p.category === cat);
  const present = CATEGORIES.filter((c) => c.id === "all" || projects.some((p) => p.category === c.id));

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex gap-2 overflow-x-auto pb-1.5 [scrollbar-width:none]">
        {present.map((c) => (
          <button key={c.id} onClick={() => setCat(c.id)} aria-pressed={cat === c.id}
            className={`min-h-[42px] shrink-0 rounded-full border px-5 text-[11px] uppercase tracking-[.16em] transition ${cat === c.id ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink"}`}>
            {c.label}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-x-7 gap-y-10 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }} className={SPANS[i % SPANS.length]}>
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
