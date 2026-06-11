import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Hustle with Amin",
  description: "How Hustle with Amin collects, uses, and protects your personal data.",
};

const sectionStyle = { marginTop: "2.5rem" } as const;
const h2Style = { fontSize: "1.4rem", fontWeight: 800, letterSpacing: "-0.01em", marginBottom: "0.75rem", color: "#15110d" } as const;
const bodyStyle = { color: "#3a342d", lineHeight: 1.7, fontSize: "1rem" } as const;

export default function PrivacyPage() {
  return (
    <article>
      <p style={{ color: "#6f6760", fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "var(--font-geist-mono), monospace", margin: 0 }}>
        Last updated · May 28, 2026
      </p>
      <h1 style={{ fontSize: "clamp(2rem, 1.5rem + 2vw, 3rem)", fontWeight: 800, letterSpacing: "-0.02em", marginTop: "1rem", color: "#15110d", lineHeight: 1.1 }}>
        Privacy Policy
      </h1>
      <p style={{ ...bodyStyle, marginTop: "1.25rem", fontSize: "1.075rem" }}>
        Hustle with Amin ("we", "us", "our") respects your privacy. This policy explains exactly what data we collect, why we collect it, how we use it, and the limited circumstances in which we share it.
      </p>

      <section style={sectionStyle}>
        <h2 style={h2Style}>1. Who we are</h2>
        <p style={bodyStyle}>
          Hustle with Amin is an online education brand operated by Amin from Lahore, Pakistan. You can reach us at{" "}
          <a href="mailto:amin@hustlewithamin.com" style={{ color: "#ec5a1a" }}>amin@hustlewithamin.com</a>.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>2. Data we collect</h2>
        <p style={bodyStyle}>
          We collect only what we need to deliver the program, process payments, and improve our marketing.
        </p>
        <ul style={{ ...bodyStyle, paddingLeft: "1.25rem", marginTop: "0.75rem" }}>
          <li><strong>Account data:</strong> name, email, country, phone, WhatsApp number (used to add you to the community).</li>
          <li><strong>Payment data:</strong> handled directly by our payment processors (e.g. Stripe, Easypaisa, JazzCash, bank transfer references). We do not store full card numbers.</li>
          <li><strong>Application data:</strong> answers you submit on the apply form.</li>
          <li><strong>Usage data:</strong> pages visited, lessons watched, time-on-page, browser, device, referring URL — collected via Google Analytics / Meta Pixel / equivalent.</li>
          <li><strong>Communications:</strong> emails and WhatsApp messages you send us.</li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>3. How we use it</h2>
        <ul style={{ ...bodyStyle, paddingLeft: "1.25rem" }}>
          <li>To deliver the program and grant access to lessons, community, and live calls.</li>
          <li>To process payments and send receipts.</li>
          <li>To send transactional emails (enrollment confirmation, cohort start, lesson drops).</li>
          <li>To send program-related updates and occasional marketing about future cohorts. You can unsubscribe at any time.</li>
          <li>To improve our website, lessons, and ads through aggregated analytics.</li>
          <li>To respond to your questions and support requests.</li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>4. Third parties we share data with</h2>
        <p style={bodyStyle}>
          We share data only with the third-party services we need to run the business:
        </p>
        <ul style={{ ...bodyStyle, paddingLeft: "1.25rem" }}>
          <li><strong>Payment processors</strong> (Stripe, Easypaisa, JazzCash, banks).</li>
          <li><strong>Email service providers</strong> (e.g. ConvertKit, MailerLite, or equivalent) for transactional and marketing emails.</li>
          <li><strong>Hosting and analytics</strong> (Vercel, Google Analytics, Meta Pixel).</li>
          <li><strong>Community platforms</strong> (WhatsApp Business, Discord) where you choose to participate.</li>
        </ul>
        <p style={bodyStyle}>
          We do not sell or rent your personal data to anyone, ever.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>5. Cookies and tracking</h2>
        <p style={bodyStyle}>
          Our website uses essential cookies for site function and analytics cookies to understand how visitors use the site. You can disable cookies in your browser, though some site features may not work correctly.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>6. Data retention</h2>
        <p style={bodyStyle}>
          We keep your data for as long as you remain an active student plus a reasonable archive period afterwards (typically 5 years) for legal, accounting, and support reasons. You can request earlier deletion (subject to legal limits — see Section 7).
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>7. Your rights</h2>
        <p style={bodyStyle}>
          You may request access to, correction of, or deletion of your personal data by emailing{" "}
          <a href="mailto:amin@hustlewithamin.com" style={{ color: "#ec5a1a" }}>amin@hustlewithamin.com</a>. We respond within 30 days.
        </p>
        <p style={bodyStyle}>
          Note: requesting deletion of your account does not constitute a refund request and does not reverse any payments. See our{" "}
          <a href="/refunds" style={{ color: "#ec5a1a" }}>Refund Policy</a>.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>8. Security</h2>
        <p style={bodyStyle}>
          We use industry-standard transport encryption (HTTPS) and reputable third-party processors for payments and storage. No internet-based system is 100% secure, but we treat your data with the same care we'd want for our own.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>9. Children</h2>
        <p style={bodyStyle}>
          Hustle with Amin is intended for users aged 18 and over. If you are under 18, please do not submit personal data without a parent's consent.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>10. Changes</h2>
        <p style={bodyStyle}>
          We may update this policy. The "Last updated" date at the top will reflect any changes. Continued use of the site after an update means you accept the updated policy.
        </p>
      </section>
    </article>
  );
}
