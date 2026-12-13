import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto grid min-h-svh w-[min(1280px,100%-40px)] content-center py-32">
      <p className="eyebrow">404</p>
      <h1 className="my-4 font-display text-[clamp(2.6rem,9vw,7rem)] leading-none">Frame not found.</h1>
      <Link href="/" className="w-fit border-b border-ink pb-1 text-xs uppercase tracking-[.16em]">Back to home</Link>
    </main>
  );
}
