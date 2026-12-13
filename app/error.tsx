"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto grid min-h-svh w-[min(1280px,100%-40px)] content-center py-32">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="my-4 font-display text-[clamp(2.4rem,8vw,6rem)] leading-none">Please try again.</h1>
      <button onClick={reset} className="w-fit border-b border-ink pb-1 text-xs uppercase tracking-[.16em]">Reload this section</button>
    </main>
  );
}
