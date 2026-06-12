"use server";

import { Resend } from "resend";

const WHATSAPP_NUMBER = "923151324140";
const NOTIFY_EMAILS = ["khadinakbaronline@gmail.com", "meetwithamin@gmail.com"];

export interface EnrollmentResult {
  ok: boolean;
  error?: string;
  whatsappUrl?: string;
}

function clean(value: FormDataEntryValue | null): string {
  if (typeof value !== "string") return "";
  return value.trim();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function submitEnrollment(
  _prev: EnrollmentResult | null,
  formData: FormData,
): Promise<EnrollmentResult> {
  const name = clean(formData.get("name"));
  const email = clean(formData.get("email"));
  const whatsapp = clean(formData.get("whatsapp"));
  const country = clean(formData.get("country"));
  const method = clean(formData.get("method"));
  const notes = clean(formData.get("notes"));
  const screenshot = formData.get("screenshot");

  if (!name || name.length < 2) return { ok: false, error: "Please enter your full name." };
  if (!email || !isValidEmail(email)) return { ok: false, error: "Please enter a valid email address." };
  if (!whatsapp || whatsapp.length < 7) return { ok: false, error: "Please enter your WhatsApp number with country code." };
  if (!country) return { ok: false, error: "Please select your country." };
  if (!method) return { ok: false, error: "Please choose a payment method." };

  let screenshotNote = "";
  if (screenshot instanceof File && screenshot.size > 0) {
    if (screenshot.size > 8 * 1024 * 1024) {
      return { ok: false, error: "Screenshot must be smaller than 8 MB." };
    }
    if (!screenshot.type.startsWith("image/") && screenshot.type !== "application/pdf") {
      return { ok: false, error: "Screenshot must be an image or PDF." };
    }
    screenshotNote = `Screenshot attached: ${screenshot.name} (${Math.round(screenshot.size / 1024)} KB) — please send it as the next message in WhatsApp.`;
  } else {
    screenshotNote = "No screenshot uploaded yet — please send your payment screenshot as the next message in WhatsApp.";
  }

  const summary = [
    `Hi Amin, I want to enroll in the $39.9 Etsy beginner system.`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    `WhatsApp: ${whatsapp}`,
    `Country: ${country}`,
    `Paid via: ${method}`,
    notes ? `Notes: ${notes}` : null,
    ``,
    screenshotNote,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;

  // Send notification email — fire-and-forget, don't block the redirect
  if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "re_your_key_here") {
    const resend = new Resend(process.env.RESEND_API_KEY);
    resend.emails.send({
      from: "Hustle with Amin <onboarding@resend.dev>",
      to: NOTIFY_EMAILS,
      subject: `New enrollment: ${name} via ${method}`,
      text: [
        `New enrollment submission — Hustle with Amin`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `WhatsApp: ${whatsapp}`,
        `Country: ${country}`,
        `Paid via: ${method}`,
        notes ? `Notes: ${notes}` : null,
        ``,
        screenshotNote,
        ``,
        `---`,
        `Submitted at: ${new Date().toISOString()}`,
      ].filter(Boolean).join("\n"),
    }).catch((err: unknown) => {
      console.error("[enroll] email send failed", err);
    });
  }

  return { ok: true, whatsappUrl };
}
