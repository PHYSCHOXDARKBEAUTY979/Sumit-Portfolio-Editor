import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { ABOUT } from "@/lib/data/content";

export default function About() {
  return (
    <section id="about" className="border-t border-line py-[clamp(72px,12vw,160px)]">
      <div className="mx-auto grid w-[min(1280px,100%-40px)] gap-10 md:grid-cols-[5fr_6fr] md:items-center md:gap-24">
        <Reveal>
          <div className="relative aspect-[4/5] border border-line [background:linear-gradient(170deg,#c9c2b8,#858585_60%,#171717)]">
            {ABOUT.photoUrl && <Image src={ABOUT.photoUrl} alt="Sumit Mitra" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />}
            {!ABOUT.photoUrl && <span className="absolute bottom-3 left-3.5 text-[10px] uppercase tracking-[.2em] text-[#F5F3EE]">Portrait placeholder</span>}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">About</p>
          <h2 className="mb-2 mt-3.5 font-display text-[clamp(2.2rem,6vw,4.2rem)] leading-none">{ABOUT.heading}</h2>
          <p className="mt-6 font-display text-[clamp(1.4rem,3vw,2rem)] italic leading-snug">“{ABOUT.quote}”</p>
          {ABOUT.intro.map((t) => <p key={t} className="mt-5 max-w-[46ch] text-muted">{t}</p>)}
        </Reveal>
      </div>
    </section>
  );
}
