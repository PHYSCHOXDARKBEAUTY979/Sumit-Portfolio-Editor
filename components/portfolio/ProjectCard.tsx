import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Project } from "@/types/project";
import { categoryLabel } from "@/lib/data/projects";
import FrameOverlay from "@/components/ui/FrameOverlay";

export default function ProjectCard({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <Link href={`/work/${p.slug}`} className={`group block ${className}`}>
      <div className="grain relative aspect-[16/10] overflow-hidden bg-[#171717]">
        {p.thumbnail ? (
          <Image src={p.thumbnail} alt="" fill sizes="(min-width:768px) 50vw, 100vw" loading="lazy" className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-105" />
        ) : (
          <>
            <div className="absolute -inset-[4%] transition-transform duration-[1400ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.07]" style={{ background: p.gradient }} />
            <span className="absolute right-4 top-3.5 z-[1] text-[9px] tracking-[.2em] text-[#F5F3EE]/70">PLACEHOLDER</span>
          </>
        )}
        <FrameOverlay start={p.order * 1800} small />
        <span className="absolute bottom-3.5 right-4 z-[2] grid size-11 translate-y-2.5 place-items-center rounded-full bg-[#F5F3EE] text-[#0B0B0B] opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"><Play size={14} /></span>
      </div>
      <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3.5 pt-4">
        <h3 className="font-display text-[clamp(1.5rem,3vw,2rem)] leading-tight">{p.title}</h3>
        <span className="eyebrow shrink-0">{categoryLabel(p.category)}</span>
      </div>
    </Link>
  );
}
