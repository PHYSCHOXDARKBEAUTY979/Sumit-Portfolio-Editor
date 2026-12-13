"use client";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import FrameOverlay from "@/components/ui/FrameOverlay";
import { SITE } from "@/lib/data/site";

const ease = [0.2, 0.7, 0.2, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 120]);
  const line = (text: string, delay: number, italic = false) => (
    <span className="block overflow-hidden">
      <motion.span className={`block ${italic ? "italic text-muted" : ""}`} initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.2, delay, ease }}>
        {text}
      </motion.span>
    </span>
  );
  return (
    <section id="home" className="relative grid min-h-svh items-end overflow-hidden pb-10 pt-28">
      <motion.div style={{ y }} aria-hidden className="absolute inset-0 -z-10 opacity-45 md:opacity-100">
        <div className="absolute -right-24 top-10 size-[70vmin] rounded-full bg-[#c9c2b8]/50 blur-3xl" />
        <div className="absolute right-[5%] top-[12%] w-[min(56vw,470px)]">
          <div className="grain relative aspect-[4/5] overflow-hidden border border-line bg-[#171717]">
            <div className="absolute inset-0 animate-[kb_18s_ease-in-out_infinite_alternate] [background:linear-gradient(160deg,#171717,#3a352f_55%,#c9c2b8)]" />
            {SITE.heroImage && <Image src={SITE.heroImage} alt="" fill priority sizes="(min-width:768px) 470px, 56vw" className="animate-[kb_18s_ease-in-out_infinite_alternate] object-cover" />}
            <div className="absolute inset-0 [background:radial-gradient(80%_50%_at_30%_20%,#F5F3EE33,transparent_70%)]" />
            <FrameOverlay />
          </div>
          <div className="grain absolute -bottom-10 -left-[22%] hidden aspect-[16/10] w-[58%] overflow-hidden border border-line bg-[#0B0B0B] shadow-2xl sm:block">
            <div className="absolute inset-0 animate-[kb_14s_ease-in-out_infinite_alternate_-4s] [background:linear-gradient(120deg,#0B0B0B,#5b5247_60%,#c9c2b8)]" />
            <FrameOverlay start={4200} small />
          </div>
        </div>
      </motion.div>
      <div className="mx-auto w-[min(1280px,100%-40px)]">
        <p className="eyebrow">Independent Video Editor · India</p>
        <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.6rem,10.5vw,8.4rem)] uppercase leading-none tracking-tight">
          {line("Every frame has a story.", 0.2)}
          {line("I make it unforgettable.", 0.35, true)}
        </h1>
        <p className="mb-9 mt-7 max-w-[34ch] text-lg">Creative video editing for creators, brands and businesses. Crafted with purpose, precision and attention to detail.</p>
        <div className="flex flex-wrap gap-3">
          <a href="#work" className="inline-flex min-h-[50px] items-center border border-ink bg-ink px-7 text-[11px] uppercase tracking-[.2em] text-ivory transition hover:bg-transparent hover:text-ink">Explore my work</a>
          <a href="#contact" className="inline-flex min-h-[50px] items-center border border-ink px-7 text-[11px] uppercase tracking-[.2em] transition hover:bg-ink hover:text-ivory">Let’s discuss your project</a>
        </div>
      </div>
    </section>
  );
}
