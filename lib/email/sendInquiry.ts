import { Resend } from "resend";
import type { ContactInput } from "@/lib/validation/contact";

// Plain-text email only, so user input is never rendered as HTML.
export async function sendInquiry(d: ContactInput) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!key || !to) throw new Error("EMAIL_NOT_CONFIGURED");

  const resend = new Resend(key);
  const clean = (s: string) => s.replace(/[\r\n]+/g, " ");
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
    to,
    replyTo: d.email,
    subject: `New inquiry: ${clean(d.projectType)} — ${clean(d.name)}`,
    text: [`Name: ${d.name}`, `Email: ${d.email}`, `Project type: ${d.projectType}`, `Budget: ${d.budget || "—"}`, `Deadline: ${d.deadline || "—"}`, "", d.description].join("\n"),
  });
  if (error) throw new Error("EMAIL_SEND_FAILED");
}
