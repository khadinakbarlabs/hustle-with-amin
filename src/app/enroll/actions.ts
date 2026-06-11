"use server";

/**
 * Enrollment form submission handler.
 *
 * Current behaviour: validates fields, builds a WhatsApp deeplink with the
 * applicant's summary pre-filled, returns it to the client to redirect into
 * WhatsApp (where the user attaches the actual payment-screenshot file in
 * the chat). The screenshot File is received but NOT persisted in this version.
 *
 * Before launch, wire screenshot upload to one of:
 *   - Cloudflare R2 / S3 (presigned PUT)
 *   - Resend email-with-attachment
 *   - Supabase Storage
 *   - Vercel Blob
 * and email Amin a copy of the submission + the screenshot URL.
 */

const WHATSAPP_NUMBER = "923151324140";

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

  // TODO: persist screenshot to R2/S3/email here.
  // eslint-disable-next-line no-console
  console.log("[enroll] new submission", {
    at: new Date().toISOString(),
    name,
    email,
    whatsapp,
    country,
    method,
    notes,
    screenshot_filename: screenshot instanceof File ? screenshot.name : null,
    screenshot_size_bytes: screenshot instanceof File ? screenshot.size : 0,
  });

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

  return { ok: true, whatsappUrl };
}
