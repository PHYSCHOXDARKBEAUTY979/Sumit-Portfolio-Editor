const TONES = [
  "linear-gradient(140deg,#171717,#4a4339 60%,#c9c2b8)", "linear-gradient(200deg,#858585,#171717 70%)",
  "linear-gradient(120deg,#0B0B0B,#5b5247 55%,#c9c2b8)", "linear-gradient(160deg,#c9c2b8,#858585 55%,#0B0B0B)",
  "linear-gradient(110deg,#2a2621,#8a8174 70%,#F5F3EE)", "linear-gradient(180deg,#3a352f,#0B0B0B)",
  "linear-gradient(130deg,#8a8174,#171717 65%)", "linear-gradient(210deg,#F5F3EE22,#4a4339 50%,#0B0B0B)",
];
const perf = { background: "repeating-linear-gradient(90deg,#F5F3EE 0 8px,transparent 8px 16px)", height: 8, opacity: 0.85 } as const;

// Decorative scrolling film strip. 16px perforation period divides the loop width exactly, so it loops seamlessly.
export default function FilmStrip() {
  const frames = [...TONES, ...TONES];
  return (
    <div aria-hidden className="overflow-hidden bg-[#0B0B0B] py-3">
      <div className="w-max animate-[strip_50s_linear_infinite]">
        <div style={perf} className="mb-2" />
        <div className="flex">
          {frames.map((g, i) => (
            <div key={i} className="relative mr-3 h-24 w-40 shrink-0 sm:h-28 sm:w-44" style={{ background: g, width: undefined }}>
              <span className="absolute bottom-1.5 left-2 font-body text-[9px] tracking-[.2em] text-[#F5F3EE]/70">{String((i % TONES.length) + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </div>
        <div style={perf} className="mt-2" />
      </div>
    </div>
  );
}
