"use client";
import { useEffect, useRef, useState } from "react";
import { Loader2, Maximize, Pause, Play } from "lucide-react";

interface Props { src: string | null; poster?: string | null; label: string; gradient?: string }

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function VideoPlayer({ src, poster, label, gradient }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);

  // Placeholder mode: simulate a 30s timeline so the UI can be inspected.
  useEffect(() => {
    if (src || !playing) return;
    const id = setInterval(() => setT((x) => (x >= 30 ? 0 : x + 0.25)), 250);
    return () => clearInterval(id);
  }, [src, playing]);

  const total = src ? dur : 30;
  const toggle = () => {
    if (!src) return setPlaying((p) => !p);
    const v = vid.current; if (!v) return;
    v.paused ? v.play().catch(() => setPlaying(false)) : v.pause();
  };
  const seek = (val: number) => {
    const next = (val / 100) * total;
    setT(next);
    if (src && vid.current) vid.current.currentTime = next;
  };
  const fullscreen = () => {
    const el = wrap.current; if (!el) return;
    document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen?.();
  };

  return (
    <div ref={wrap} className="group relative aspect-video overflow-hidden border border-line bg-[#0B0B0B] text-[#F5F3EE]">
      {src ? (
        <video ref={vid} src={src} poster={poster ?? undefined} preload="metadata" playsInline muted={false}
          className="absolute inset-0 size-full object-cover"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onWaiting={() => setLoading(true)} onCanPlay={() => setLoading(false)}
          onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
          onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} />
      ) : (
        <>
          <div className="absolute inset-0 transition-transform duration-[6000ms] ease-linear" style={{ background: gradient ?? "linear-gradient(120deg,#0B0B0B,#2a2621 55%,#8a8174)", transform: playing ? "scale(1.12)" : "none" }} />
          <span className="absolute left-3.5 top-3 text-[10px] uppercase tracking-[.2em] opacity-70">Placeholder — {label} not yet uploaded</span>
        </>
      )}
      {loading && <Loader2 className="absolute inset-0 m-auto animate-spin" aria-label="Loading" />}
      {!playing && (
        <button onClick={toggle} aria-label={`Play ${label}`} className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full border border-[#F5F3EE88] backdrop-blur-sm transition hover:scale-105">
          <Play size={22} />
        </button>
      )}
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/70 to-transparent px-3.5 py-2.5 text-xs">
        <button onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="grid size-9 place-items-center">{playing ? <Pause size={16} /> : <Play size={16} />}</button>
        <input type="range" min={0} max={100} value={total ? (t / total) * 100 : 0} onChange={(e) => seek(+e.target.value)} aria-label="Seek" className="min-w-0 flex-1 accent-[#F5F3EE]" />
        <time className="min-w-[74px] text-right tabular-nums">{fmt(t)} / {fmt(total)}</time>
        <button onClick={fullscreen} aria-label="Fullscreen" className="grid size-9 place-items-center"><Maximize size={16} /></button>
      </div>
    </div>
  );
}
