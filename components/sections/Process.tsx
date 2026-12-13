import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Timeline from "@/components/ui/Timeline";
import { PROCESS } from "@/lib/data/content";

export default function Process() {
  return (
    <section id="process" className="border-t border-line py-[clamp(72px,12vw,160px)]">
      <div className="mx-auto w-[min(1280px,100%-40px)]">
        <SectionHead eyebrow="Working Process" title="From brief" em="to final cut." />
        <Reveal><Timeline /></Reveal>
        <ol className="grid md:grid-cols-4">
          {PROCESS.map((s, i) => (
            <li key={s.n} className="border-t border-line py-7 md:pr-6">
              <Reveal delay={i * 0.12}>
                <span className="font-display text-6xl italic leading-none text-line">{s.n}</span>
                <h3 className="mb-2 mt-3.5 font-display text-3xl">{s.title}</h3>
                <p className="max-w-[28ch] text-muted">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
