"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitEnrollment, type EnrollmentResult } from "./actions";

const COUNTRIES = [
  "Pakistan", "India", "Bangladesh", "United Arab Emirates",
  "Saudi Arabia", "United Kingdom", "United States", "Canada",
  "Australia", "Germany", "Other",
];

const METHODS = [
  { value: "Easypaisa", label: "Easypaisa", note: "Mobile wallet" },
  { value: "JazzCash", label: "JazzCash", note: "Mobile wallet" },
  { value: "Bank transfer (PKR)", label: "Bank transfer", note: "HBL / Meezan / any PKR bank" },
  { value: "Wise (USD)", label: "Wise / USD", note: "Pay $39.9 in USD" },
];

export function EnrollForm() {
  const [state, formAction, pending] = useActionState<EnrollmentResult | null, FormData>(submitEnrollment, null);
  const [fileName, setFileName] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok && state.whatsappUrl) {
      const id = setTimeout(() => {
        window.location.href = state.whatsappUrl!;
      }, 1200);
      return () => clearTimeout(id);
    }
  }, [state]);

  if (state?.ok && state.whatsappUrl) {
    return (
      <div
        style={{
          padding: "2rem",
          background: "white",
          borderRadius: 16,
          border: "2px solid var(--c-orange)",
          textAlign: "center",
        }}
      >
        <p style={{ fontSize: "2.5rem", margin: 0 }}>✅</p>
        <h2 style={{ marginTop: "0.75rem", fontSize: "1.5rem", fontWeight: 800 }}>
          Submitted — opening WhatsApp…
        </h2>
        <p className="muted" style={{ marginTop: "0.5rem", fontSize: "0.95rem" }}>
          Send the payment screenshot as the next message. Amin will add you to the group within 24 hours.
        </p>
        <a
          href={state.whatsappUrl}
          className="btn btn-orange btn-lg"
          style={{ marginTop: "1.5rem" }}
        >
          Open WhatsApp now →
        </a>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      style={{
        background: "white",
        border: "1px solid var(--c-line)",
        borderRadius: 16,
        padding: "clamp(1.5rem, 1rem + 2vw, 2.5rem)",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
      }}
    >
      <h2 style={{ margin: 0, fontSize: "1.4rem", fontWeight: 800, letterSpacing: "-0.01em" }}>
        2. Send your details + payment screenshot
      </h2>
      <p className="muted" style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.5 }}>
        Fill the fields, attach your payment screenshot, then submit. You&rsquo;ll be redirected to WhatsApp to confirm — Amin adds you to the group within 24 hours.
      </p>

      <Field label="Your full name" name="name" required placeholder="e.g. Hira Zaheer" />
      <Field label="Email" name="email" required type="email" placeholder="you@example.com" />
      <Field
        label="WhatsApp number (with country code)"
        name="whatsapp"
        required
        type="tel"
        placeholder="+92 300 1234567"
      />

      <SelectField
        label="Country"
        name="country"
        required
        options={COUNTRIES}
        placeholder="Select your country"
      />

      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: "0.5rem" }}>
          How did you pay? <span style={{ color: "var(--c-orange)" }}>*</span>
        </legend>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "0.5rem",
          }}
        >
          {METHODS.map((m) => (
            <label
              key={m.value}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                padding: "0.75rem 1rem",
                border: "1px solid var(--c-line)",
                borderRadius: 12,
                cursor: "pointer",
                background: "var(--c-bg)",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 700, fontSize: "0.9rem" }}>
                <input type="radio" name="method" value={m.value} required style={{ accentColor: "var(--c-orange)" }} />
                {m.label}
              </span>
              <span className="muted" style={{ fontSize: "0.78rem" }}>{m.note}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="screenshot" style={{ display: "block", fontSize: "0.9rem", fontWeight: 700, marginBottom: "0.5rem" }}>
          Payment screenshot <span style={{ color: "var(--c-orange)" }}>*</span>
        </label>
        <label
          htmlFor="screenshot"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            padding: "1.5rem",
            border: "2px dashed var(--c-line)",
            borderRadius: 12,
            cursor: "pointer",
            background: "var(--c-bg)",
            textAlign: "center",
          }}
        >
          <span aria-hidden style={{ fontSize: "1.75rem" }}>📎</span>
          <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>
            {fileName || "Tap to upload payment screenshot"}
          </span>
          <span className="muted" style={{ fontSize: "0.78rem" }}>
            JPG / PNG / PDF · up to 8 MB
          </span>
        </label>
        <input
          id="screenshot"
          name="screenshot"
          type="file"
          accept="image/*,application/pdf"
          required
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
          style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }}
        />
      </div>

      <div>
        <label htmlFor="notes" style={{ display: "block", fontSize: "0.9rem", fontWeight: 700, marginBottom: "0.5rem" }}>
          Notes <span className="muted" style={{ fontWeight: 400 }}>(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Anything Amin should know about your goals, niche idea, or questions"
          style={{
            width: "100%",
            padding: "0.75rem 1rem",
            border: "1px solid var(--c-line)",
            borderRadius: 12,
            fontFamily: "inherit",
            fontSize: "0.95rem",
            resize: "vertical",
            background: "var(--c-bg)",
            color: "var(--c-ink)",
          }}
        />
      </div>

      <label
        style={{
          display: "flex",
          gap: "0.5rem",
          alignItems: "flex-start",
          fontSize: "0.85rem",
          color: "var(--c-ink-soft)",
          lineHeight: 1.5,
        }}
      >
        <input type="checkbox" required style={{ accentColor: "var(--c-orange)", marginTop: 3 }} />
        <span>
          I have read and accept the{" "}
          <a href="/refunds" style={{ color: "var(--c-orange)", textDecoration: "underline" }}>refund policy</a>,{" "}
          <a href="/terms" style={{ color: "var(--c-orange)", textDecoration: "underline" }}>terms</a> and{" "}
          <a href="/privacy" style={{ color: "var(--c-orange)", textDecoration: "underline" }}>privacy policy</a>. I understand all payments are final.
        </span>
      </label>

      {state?.ok === false && state.error ? (
        <div
          role="alert"
          style={{
            padding: "0.75rem 1rem",
            background: "#fef0e6",
            border: "1px solid var(--c-orange)",
            color: "var(--c-orange-dark)",
            borderRadius: 10,
            fontSize: "0.9rem",
            fontWeight: 600,
          }}
        >
          {state.error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-orange btn-lg btn-block"
        style={{ marginTop: "0.5rem", opacity: pending ? 0.7 : 1 }}
      >
        {pending ? "Submitting…" : "Submit + open WhatsApp →"}
      </button>

      <p className="muted" style={{ margin: 0, fontSize: "0.78rem", textAlign: "center" }}>
        After submitting you&rsquo;ll be redirected to WhatsApp with your details pre-filled. Send the screenshot as the next message.
      </p>
    </form>
  );
}

interface FieldProps {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}

function Field({ label, name, required, type = "text", placeholder }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} style={{ display: "block", fontSize: "0.9rem", fontWeight: 700, marginBottom: "0.5rem" }}>
        {label} {required ? <span style={{ color: "var(--c-orange)" }}>*</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "0.75rem 1rem",
          border: "1px solid var(--c-line)",
          borderRadius: 12,
          fontFamily: "inherit",
          fontSize: "0.95rem",
          background: "var(--c-bg)",
          color: "var(--c-ink)",
        }}
      />
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  name: string;
  required?: boolean;
  options: string[];
  placeholder?: string;
}

function SelectField({ label, name, required, options, placeholder }: SelectFieldProps) {
  return (
    <div>
      <label htmlFor={name} style={{ display: "block", fontSize: "0.9rem", fontWeight: 700, marginBottom: "0.5rem" }}>
        {label} {required ? <span style={{ color: "var(--c-orange)" }}>*</span> : null}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        style={{
          width: "100%",
          padding: "0.75rem 1rem",
          border: "1px solid var(--c-line)",
          borderRadius: 12,
          fontFamily: "inherit",
          fontSize: "0.95rem",
          background: "var(--c-bg)",
          color: "var(--c-ink)",
        }}
      >
        <option value="" disabled>{placeholder ?? "Select…"}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
