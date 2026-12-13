import { NextResponse } from "next/server";
import { z } from "zod";
import { contactSchema } from "@/lib/validation/contact";
import { rateLimit } from "@/lib/security/rateLimit";
import { sendInquiry } from "@/lib/email/sendInquiry";

export const runtime = "nodejs";

const bodySchema = contactSchema.extend({ website: z.string().max(0).optional(), startedAt: z.number() });
const fail = (status: number, message: string, fields?: Record<string, string>) => NextResponse.json({ ok: false, message, fields }, { status });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) return fail(403, "Request not allowed.");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (!rateLimit(`contact:${ip}`)) return fail(429, "Too many requests. Please try again later.");
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return fail(413, "Request too large.");

  let json: unknown;
  try { json = await req.json(); } catch { return fail(400, "Invalid request."); }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const i of parsed.error.issues) fields[String(i.path[0] ?? "form")] ??= i.message;
    return fail(400, fields.website ? "Could not send message." : "Please check the highlighted fields.", fields.website ? undefined : fields);
  }
  if (Date.now() - parsed.data.startedAt < 3000) return fail(400, "Could not send message.");

  const { website: _w, startedAt: _s, ...data } = parsed.data;
  void _w; void _s;
  try {
    await sendInquiry(data);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] failed:", e instanceof Error ? e.message : "unknown");
    return fail(502, "We couldn’t send your message. Please try again later.");
  }
}
