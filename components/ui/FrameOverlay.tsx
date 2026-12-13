"use client";
import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");
const FPS = 24;

function Timecode({ start }: { start: number }) {
  const [f, setF] = useState(start);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setF((x) => x + 3), 125); // 3 frames per 125ms = 24fps
    return () => clearInterval(id);
  }, []);
  const s = Math.floor(f / FPS);
  return <span className="tabular-nums">{pad(Math.floor(s / 3600))}:{pad(Math.floor(s / 60) % 60)}:{pad(s % 60)}:{pad(f % FPS)}</span>;
}

// Decorative viewfinder: corner brackets, REC dot, running timecode. Purely visual.
export default function FrameOverlay({ start = 0, small = false }: { start?: number; small?: boolean }) {
  const c = "absolute size-3.5 border-[#F5F3EE]/80";
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 z-[1] p-3 font-body text-[#F5F3EE] ${small ? "text-[9px]" : "text-[10px]"} tracking-[.18em]`}>
      <i className={`${c} left-3 top-3 border-l border-t`} /><i className={`${c} right-3 top-3 border-r border-t`} />
      <i className={`${c} bottom-3 left-3 border-b border-l`} /><i className={`${c} bottom-3 right-3 border-b border-r`} />
      <div className="absolute left-7 top-5 flex items-center gap-1.5"><b className="size-1.5 animate-[rec_1.6s_ease-in-out_infinite] rounded-full bg-[#e5484d]" />REC</div>
      <div className="absolute bottom-5 left-7 opacity-90"><Timecode start={start} /></div>
    </div>
  );
}
