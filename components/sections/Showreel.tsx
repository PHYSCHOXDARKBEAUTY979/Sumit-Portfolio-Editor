import Reveal from "@/components/ui/Reveal";
import VideoPlayer from "@/components/portfolio/VideoPlayer";
import { SITE } from "@/lib/data/site";

export default function Showreel() {
  return (
    <section id="reel" className="border-t border-line py-[clamp(72px,12vw,160px)]">
      <div className="mx-auto w-[min(1280px,100%-40px)]">
        <Reveal className="mb-[clamp(32px,6vw,72px)] grid gap-4 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow">Showreel</p>
            <h2 className="mt-3.5 font-display text-[clamp(2.2rem,6.5vw,4.6rem)] leading-none">Motion, <em className="text-muted">in brief.</em></h2>
          </div>
          <p className="max-w-[38ch] md:justify-self-end">A short reel of recent edits. Audio never plays automatically.</p>
        </Reveal>
        <Reveal><VideoPlayer src={SITE.showreelUrl} poster={SITE.showreelPoster} label="showreel" /></Reveal>
      </div>
    </section>
  );
}
