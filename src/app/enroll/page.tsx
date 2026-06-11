import type { Metadata } from "next";
import Link from "next/link";
import { EnrollForm } from "./EnrollForm";

export const metadata: Metadata = {
  title: "Enroll — $39.9 Etsy beginner system | Hustle with Amin",
  description:
    "Pay $39.9 (or PKR equivalent) via Easypaisa, JazzCash, bank transfer or Wise. Submit your details + payment screenshot. Amin adds you within 24 hours.",
};

/**
 * Bank / payment details — REPLACE THE PLACEHOLDERS with your real accounts
 * before going live. Account numbers are intentionally fake.
 */
const PAYMENT_OPTIONS = [
  {
    id: "easypaisa",
    title: "Easypaisa",
    note: "Fastest from Pakistan · ~30 sec confirmation",
    rows: [
      { label: "Account title", value: "Muhammad Amin" },
      { label: "Number", value: "+92 315 132 4140" },
      { label: "Amount", value: "PKR 10,999" },
    ],
  },
  {
    id: "jazzcash",
    title: "JazzCash",
    note: "Same number as Easypaisa",
    rows: [
      { label: "Account title", value: "Muhammad Amin" },
      { label: "Number", value: "+92 315 132 4140" },
      { label: "Amount", value: "PKR 10,999" },
    ],
  },
  {
    id: "bank",
    title: "Bank transfer (PKR)",
    note: "HBL · IBAN ready for IBFT",
    rows: [
      { label: "Bank", value: "Habib Bank Limited (HBL)" },
      { label: "Account title", value: "Muhammad Amin" },
      { label: "IBAN", value: "PK00 HABB 0000 0000 0000 0000" },
      { label: "Amount", value: "PKR 10,999" },
    ],
  },
  {
    id: "wise",
    title: "Wise — USD",
    note: "For international (UAE / UK / US students)",
    rows: [
      { label: "Email on Wise", value: "amin@hustlewithamin.com" },
      { label: "Currency", value: "USD" },
      { label: "Amount", value: "$39.9" },
    ],
  },
];

export default function EnrollPage() {
  return (
    <div className="v4">
      <header
        style={{
          borderBottom: "1px solid var(--c-line)",
          background: "var(--c-bg)",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.85rem 1.5rem",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "baseline",
              gap: 6,
              color: "var(--c-ink)",
              textDecoration: "none",
            }}
          >
            <span style={{ fontWeight: 800 }}>Hustle</span>
            <span className="serif orange" style={{ fontSize: "1.1rem" }}>with Amin</span>
          </Link>
          <Link href="/" className="muted" style={{ fontSize: "0.85rem", textDecoration: "none" }}>
            ← Back to site
          </Link>
        </div>
      </header>

      <main style={{ padding: "clamp(2rem, 1rem + 3vw, 4rem) 0 6rem" }}>
        <div className="container narrow">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p className="eyebrow" style={{ color: "var(--c-orange)" }}>Enroll · 2 quick steps</p>
            <h1
              style={{
                marginTop: "1rem",
                fontSize: "clamp(1.875rem, 1.4rem + 2vw, 3rem)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                lineHeight: 1.05,
              }}
            >
              Pay first, then send details.{" "}
              <span className="serif orange">You&rsquo;re in within 24 hours.</span>
            </h1>
            <p className="lead" style={{ marginTop: "1rem" }}>
              The course is <strong>$39.9</strong> (≈ PKR 10,999). Choose a payment method below, pay, then send your details + screenshot in step 2.
            </p>
          </div>

          <section
            style={{
              background: "white",
              border: "2px solid var(--c-ink)",
              borderRadius: 16,
              padding: "clamp(1.5rem, 1rem + 2vw, 2.5rem)",
              marginBottom: "2rem",
              position: "relative",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: -14,
                left: 16,
                background: "var(--c-ink)",
                color: "white",
                fontSize: "0.7rem",
                fontWeight: 700,
                padding: "0.3rem 0.7rem",
                borderRadius: 999,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Step 1 of 2
            </span>

            <h2 style={{ margin: 0, fontSize: "1.4rem", fontWeight: 800, letterSpacing: "-0.01em" }}>
              Pay $39.9 / PKR 10,999 to one of these accounts
            </h2>
            <p className="muted" style={{ margin: "0.5rem 0 0", fontSize: "0.92rem", lineHeight: 1.5 }}>
              Pick whatever&rsquo;s easiest. Take a screenshot of the payment confirmation — you&rsquo;ll upload it in step 2.
            </p>

            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "2rem 0 0",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1rem",
              }}
            >
              {PAYMENT_OPTIONS.map((opt) => (
                <li
                  key={opt.id}
                  style={{
                    background: "var(--c-bg)",
                    border: "1px solid var(--c-line)",
                    borderRadius: 12,
                    padding: "1.25rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "0.5rem" }}>
                    <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 800 }}>{opt.title}</h3>
                    <span className="muted" style={{ fontSize: "0.75rem" }}>{opt.note}</span>
                  </div>
                  <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    {opt.rows.map((r) => (
                      <div
                        key={r.label}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "0.5rem",
                          paddingBottom: "0.4rem",
                          borderBottom: "1px dashed var(--c-line)",
                          fontSize: "0.85rem",
                        }}
                      >
                        <dt className="muted" style={{ margin: 0 }}>{r.label}</dt>
                        <dd
                          style={{
                            margin: 0,
                            fontWeight: 700,
                            color: "var(--c-ink)",
                            fontFamily: r.label.toLowerCase().includes("iban") || r.label === "Number"
                              ? "var(--f-mono)"
                              : "inherit",
                            textAlign: "right",
                            wordBreak: "break-all",
                          }}
                        >
                          {r.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>

            <p
              className="muted"
              style={{
                marginTop: "1.5rem",
                marginBottom: 0,
                fontSize: "0.8rem",
                padding: "0.75rem 1rem",
                background: "var(--c-bg)",
                border: "1px dashed var(--c-line)",
                borderRadius: 10,
              }}
            >
              ⚠️ Placeholder account numbers. Replace with your real ones in <code style={{ fontFamily: "var(--f-mono)" }}>src/app/enroll/page.tsx</code> before launch.
            </p>
          </section>

          <EnrollForm />

          <div
            style={{
              marginTop: "2rem",
              padding: "1.25rem",
              background: "var(--c-bg-alt)",
              borderRadius: 12,
              textAlign: "center",
            }}
          >
            <p style={{ margin: 0, fontSize: "0.92rem" }}>
              Stuck? Message Amin directly on{" "}
              <a
                href="https://wa.me/923151324140"
                target="_blank"
                rel="noreferrer"
                className="orange"
                style={{ textDecoration: "underline", fontWeight: 700 }}
              >
                WhatsApp +92 315 132 4140
              </a>
              .
            </p>
            <p className="muted" style={{ margin: "0.5rem 0 0", fontSize: "0.78rem" }}>
              By enrolling you accept our{" "}
              <Link href="/refunds" style={{ color: "var(--c-orange)", textDecoration: "underline" }}>strict no-refund policy</Link>,{" "}
              <Link href="/terms" style={{ color: "var(--c-orange)", textDecoration: "underline" }}>terms</Link> and{" "}
              <Link href="/privacy" style={{ color: "var(--c-orange)", textDecoration: "underline" }}>privacy policy</Link>.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
