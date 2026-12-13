import { NAV } from "@/lib/data/nav";

// Server component: reads CONTACT_EMAIL on the server; the address is only rendered if configured.
export default function Footer() {
  const email = process.env.CONTACT_EMAIL;
  return (
    <footer className="border-t border-line pb-10 pt-14">
      <div className="mx-auto w-[min(1280px,100%-40px)]">
        <p className="mb-9 break-words font-display text-[clamp(2.4rem,13vw,10rem)] leading-none tracking-tight">SUMIT MITRA</p>
        <div className="flex flex-wrap items-end justify-between gap-7">
          <ul className="flex flex-wrap gap-5 text-xs uppercase tracking-[.14em]">
            {NAV.map((n) => <li key={n.id}><a href={`/#${n.id}`}>{n.label}</a></li>)}
          </ul>
          <p className="eyebrow">{email ? <a href={`mailto:${email}`} className="border-b border-line">{email}</a> : "Email: set CONTACT_EMAIL"} · © {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
