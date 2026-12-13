import Reveal from "@/components/ui/Reveal";
import WorkGrid from "@/components/portfolio/WorkGrid";
import { sortedProjects } from "@/lib/data/projects";

export default function Work() {
  return (
    <section id="work" className="border-t border-line py-[clamp(72px,12vw,160px)]">
      <div className="mx-auto w-[min(1280px,100%-40px)]">
        <Reveal className="mb-[clamp(32px,6vw,72px)] grid gap-4 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow">Selected Work</p>
            <h2 className="mt-3.5 font-display text-[clamp(2.2rem,6.5vw,4.6rem)] leading-none">Stories, <em className="text-muted">edited.</em></h2>
          </div>
          <p className="max-w-[38ch] md:justify-self-end">Placeholder projects for now. Real work is added later through the admin dashboard.</p>
        </Reveal>
        <WorkGrid projects={sortedProjects()} />
      </div>
    </section>
  );
}
