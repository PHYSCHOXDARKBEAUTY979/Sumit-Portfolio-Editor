"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { SERVICES } from "@/lib/data/content";

export default function Services() {
  const [open, setOpen] = useState<string | null>(SERVICES[0].id);
  return (
    <section id="services" className="border-t border-line py-[clamp(72px,12vw,160px)]">
      <div className="mx-auto w-[min(1280px,100%-40px)]">
        <SectionHead eyebrow="Services" title="What I" em="offer." note="No fixed packages. Every project is quoted individually from your brief." />
        <div>
          {SERVICES.map((s, i) => {
            const o = open === s.id;
            return (
              <div key={s.id} className="border-t border-line last:border-b">
                <button onClick={() => setOpen(o ? null : s.id)} aria-expanded={o} aria-controls={`sv-${s.id}`} className="group grid min-h-16 w-full grid-cols-[40px_1fr_24px] items-center gap-2 py-6 text-left">
                  <span className="eyebrow">0{i + 1}</span>
                  <h3 className="font-display text-[clamp(1.7rem,4.6vw,3.2rem)] leading-tight transition-transform duration-500 group-hover:translate-x-2.5">{s.name}</h3>
                  <Plus size={20} className={`transition-transform duration-500 ${o ? "rotate-45" : ""}`} />
                </button>
                <div id={`sv-${s.id}`} className={`grid transition-[grid-template-rows] duration-500 ${o ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden pl-12 text-muted">
                    <div className="pb-7">
                      <p className="mb-3 max-w-[52ch]">{s.summary}</p>
                      <p className="mb-4"><span className="font-normal text-ink">Deliverables:</span> {s.deliverables.join(" · ")}</p>
                      <a href="#contact" className="border-b border-ink text-xs uppercase tracking-[.16em] text-ink">Request a custom quote</a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
