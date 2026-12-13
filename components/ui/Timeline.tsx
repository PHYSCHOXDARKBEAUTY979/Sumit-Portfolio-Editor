// Decorative editing-timeline graphic with a moving playhead. Clips: [left%, width%].
const V1: [number, number][] = [[2, 18], [21, 12], [34, 24], [59, 15], [75, 22]];
const V2: [number, number][] = [[8, 22], [38, 16], [58, 28]];
const A1: [number, number][] = [[0, 34], [36, 28], [66, 33]];
const bars = (n: number, seed: number) => Array.from({ length: n }, (_, i) => 18 + Math.abs(Math.sin(i * 0.9 + seed) * 62) + (i % 5) * 3);

function Track({ label, clips, tone, audio = false, seed = 0 }: { label: string; clips: [number, number][]; tone: string; audio?: boolean; seed?: number }) {
  return (
    <div className="grid grid-cols-[28px_1fr] items-center gap-2">
      <span className="font-body text-[9px] tracking-[.18em] text-muted">{label}</span>
      <div className="relative h-8 border border-line sm:h-10">
        {clips.map(([l, w], i) => (
          <div key={i} className={`absolute inset-y-[3px] overflow-hidden ${tone}`} style={{ left: `${l}%`, width: `${w}%` }}>
            {audio && <div className="flex h-full items-center gap-[2px] px-1">{bars(Math.round(w * 1.2), seed + i).map((h, k) => <i key={k} className="w-[2px] shrink-0 bg-ivory/70" style={{ height: `${h}%` }} />)}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Timeline() {
  return (
    <div aria-hidden className="relative mb-14 grid gap-2 border border-line bg-card/40 p-3 sm:p-5">
      <Track label="V2" clips={V2} tone="bg-muted/70" />
      <Track label="V1" clips={V1} tone="bg-ink/85" />
      <Track label="A1" clips={A1} tone="bg-ink/55" audio seed={1} />
      <div className="pointer-events-none absolute inset-y-3 left-[calc(28px+0.5rem+0.75rem)] right-3 sm:left-[calc(28px+0.5rem+1.25rem)] sm:right-5 sm:inset-y-5">
        <div className="absolute inset-y-0 w-px animate-[playhead_14s_linear_infinite] bg-[#e5484d]"><i className="absolute -top-1 -left-[3px] size-[7px] rounded-full bg-[#e5484d]" /></div>
      </div>
    </div>
  );
}
