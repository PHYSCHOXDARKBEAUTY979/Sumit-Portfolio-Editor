"use client";
import { useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { PROJECT_TYPES, contactSchema } from "@/lib/validation/contact";

type Status = "idle" | "loading" | "success" | "error";
const line = "w-full border-0 border-b border-line bg-transparent py-2.5 text-base text-ink outline-none transition-colors focus:border-ink rounded-none";

export default function Contact() {
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = contactSchema.safeParse(fd);
    if (!parsed.success) {
      const f: Record<string, string> = {};
      for (const i of parsed.error.issues) f[String(i.path[0])] ??= i.message;
      setErrors(f); setStatus("idle"); return;
    }
    setErrors({}); setStatus("loading"); setMsg("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...parsed.data, website: fd.website ?? "", startedAt: startedAt.current }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) { setStatus("success"); form.reset(); return; }
      setErrors(data.fields ?? {}); setMsg(data.message ?? "Something went wrong."); setStatus("error");
    } catch { setMsg("Network error. Please try again."); setStatus("error"); }
  }

  const Err = ({ k }: { k: string }) => errors[k] ? <small id={`${k}-err`} className="mt-1 block text-xs text-[#a4442f]">{errors[k]}</small> : null;
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });
  const label = "text-[11px] uppercase tracking-[.18em] text-muted";

  return (
    <section id="contact" className="border-t border-line py-[clamp(72px,12vw,160px)]">
      <div className="mx-auto grid w-[min(1280px,100%-40px)] gap-12 md:grid-cols-[5fr_6fr] md:gap-24">
        <Reveal>
          <p className="eyebrow">Contact · Email only</p>
          <h2 className="mb-5 mt-3.5 font-display text-[clamp(2.2rem,6.5vw,4.6rem)] leading-none">Let’s make <em className="text-muted">something.</em></h2>
          <p className="max-w-[36ch] text-muted">Tell me about your project. I’ll reply by email with questions and a custom quotation.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="grid gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div><label htmlFor="name" className={label}>Name</label><input id="name" name="name" autoComplete="name" className={line} {...aria("name")} /><Err k="name" /></div>
              <div><label htmlFor="email" className={label}>Email</label><input id="email" name="email" type="email" autoComplete="email" className={line} {...aria("email")} /><Err k="email" /></div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div><label htmlFor="projectType" className={label}>Project type</label>
                <select id="projectType" name="projectType" defaultValue="" className={line} {...aria("projectType")}>
                  <option value="" disabled>Select…</option>
                  {PROJECT_TYPES.map((t) => <option key={t} className="text-[#171717]">{t}</option>)}
                </select><Err k="projectType" /></div>
              <div><label htmlFor="budget" className={label}>Approx. budget (optional)</label><input id="budget" name="budget" className={line} /></div>
            </div>
            <div><label htmlFor="description" className={label}>Project description</label><textarea id="description" name="description" rows={4} className={line} {...aria("description")} /><Err k="description" /></div>
            <div><label htmlFor="deadline" className={label}>Deadline (optional)</label><input id="deadline" name="deadline" type="date" className={line} {...aria("deadline")} /><Err k="deadline" /></div>
            {/* Honeypot: hidden from people and assistive tech */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <button type="submit" disabled={status === "loading"} className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-ink bg-ink px-7 text-[11px] uppercase tracking-[.2em] text-ivory transition hover:bg-transparent hover:text-ink disabled:opacity-60">
              {status === "loading" && <Loader2 size={14} className="animate-spin" />}{status === "loading" ? "Sending…" : "Send inquiry"}
            </button>
            <div aria-live="polite">
              {status === "success" && <p className="border border-line p-4 text-sm">Thank you. Your inquiry has been sent and I’ll reply by email.</p>}
              {status === "error" && <p className="border border-[#a4442f] p-4 text-sm text-[#a4442f]">{msg}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
