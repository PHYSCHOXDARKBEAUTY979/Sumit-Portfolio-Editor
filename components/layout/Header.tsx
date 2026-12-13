"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/data/nav";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top)] transition-colors duration-500 ${scrolled ? "border-line bg-ivory/90 backdrop-blur" : "border-transparent"}`}>
      <div className="mx-auto flex h-16 w-[min(1280px,100%-40px)] items-center justify-between">
        <a href="/#home" className="text-[13px] font-medium tracking-[.32em]">SUMIT MITRA</a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex gap-9">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`/#${n.id}`} aria-current={active === n.id ? "true" : undefined}
                   className={`border-b py-1.5 text-xs uppercase tracking-[.16em] transition-colors ${active === n.id ? "border-ink" : "border-transparent hover:border-ink"}`}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button className="grid size-10 place-items-center rounded-full border border-line md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed inset-0 -z-10 flex flex-col justify-center gap-2 bg-ivory px-7">
            {NAV.map((n) => (
              <a key={n.id} href={`/#${n.id}`} onClick={() => setOpen(false)} className="border-b border-line py-2 font-display text-5xl">{n.label}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
