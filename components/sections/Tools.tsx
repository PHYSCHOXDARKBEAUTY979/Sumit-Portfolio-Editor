import Reveal from "@/components/ui/Reveal";
import { TOOLS } from "@/lib/data/content";

const cols: Record<number, string> = { 1: "md:grid-cols-1", 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-4", 5: "md:grid-cols-5" };

export default function Tools() {
  return (
    <section id="tools" className="border-t border-line py-[clamp(56px,9vw,120px)]">
      <div className="mx-auto w-[min(1280px,100%-40px)]">
        <Reveal>
          <p className="eyebrow mb-6">Creative Tools</p>
          <ul className={`grid grid-cols-2 gap-px border border-line bg-line ${cols[TOOLS.length] ?? "md:grid-cols-4"}`}>
            {TOOLS.map((t, i) => (
              <li key={t.name} className={`group flex min-h-48 flex-col justify-between bg-ivory p-7 transition-colors duration-500 hover:bg-ink hover:text-ivory ${i === TOOLS.length - 1 && TOOLS.length % 2 ? "col-span-2 md:col-span-1" : ""}`}>
                <span className="font-display text-4xl italic opacity-50">{t.abbr}</span>
                <div>
                  <h3 className="font-display text-2xl">{t.name}</h3>
                  <p className="text-xs text-muted group-hover:text-ivory/70">{t.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
