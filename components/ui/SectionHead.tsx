import Reveal from "./Reveal";

export default function SectionHead({ eyebrow, title, em, note }: { eyebrow: string; title: string; em?: string; note?: string }) {
  return (
    <Reveal className="mb-[clamp(32px,6vw,72px)] grid gap-4 md:grid-cols-2 md:items-end">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3.5 font-display text-[clamp(2.2rem,6.5vw,4.6rem)] leading-none">{title} {em && <em className="text-muted">{em}</em>}</h2>
      </div>
      {note && <p className="max-w-[38ch] md:justify-self-end">{note}</p>}
    </Reveal>
  );
}
