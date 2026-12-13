import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { TESTIMONIALS } from "@/lib/data/content";

export default function Testimonials() {
  if (TESTIMONIALS.length === 0) return null; // hidden until genuine testimonials exist
  return (
    <section id="testimonials" className="border-t border-line py-[clamp(72px,12vw,160px)]">
      <div className="mx-auto w-[min(1280px,100%-40px)]">
        <SectionHead eyebrow="Kind Words" title="Client" em="feedback." />
        <div className="grid gap-10 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <Reveal key={t.name}>
              <blockquote className="font-display text-2xl italic leading-snug">“{t.feedback}”</blockquote>
              <div className="mt-5 flex items-center gap-3">
                {t.imageUrl && <Image src={t.imageUrl} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />}
                <p className="eyebrow">{t.name} · {t.projectType}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
