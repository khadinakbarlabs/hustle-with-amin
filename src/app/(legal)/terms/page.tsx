import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Hustle with Amin",
  description: "Terms of service for Hustle with Amin programs and website.",
};

const sectionStyle = { marginTop: "2.5rem" } as const;
const h2Style = { fontSize: "1.4rem", fontWeight: 800, letterSpacing: "-0.01em", marginBottom: "0.75rem", color: "#15110d" } as const;
const bodyStyle = { color: "#3a342d", lineHeight: 1.7, fontSize: "1rem" } as const;

export default function TermsPage() {
  return (
    <article>
      <p style={{ color: "#6f6760", fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "var(--font-geist-mono), monospace", margin: 0 }}>
        Last updated · May 28, 2026
      </p>
      <h1 style={{ fontSize: "clamp(2rem, 1.5rem + 2vw, 3rem)", fontWeight: 800, letterSpacing: "-0.02em", marginTop: "1rem", color: "#15110d", lineHeight: 1.1 }}>
        Terms of Service
      </h1>
      <p style={{ ...bodyStyle, marginTop: "1.25rem", fontSize: "1.075rem" }}>
        These Terms govern your use of the Hustle with Amin website, programs, community, and any related services (the "Services"). By using the Services or enrolling in any program, you agree to these Terms in full. If you do not agree, do not use the Services.
      </p>

      <section style={sectionStyle}>
        <h2 style={h2Style}>1. Eligibility</h2>
        <p style={bodyStyle}>
          You must be at least 18 years old to enroll. By enrolling you confirm you have the legal capacity to enter into a binding agreement.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>2. Enrollment and payment</h2>
        <p style={bodyStyle}>
          Enrollment is confirmed only upon successful receipt of payment. All prices are quoted in PKR (Pakistani Rupees) and are inclusive of any applicable taxes unless stated otherwise.
        </p>
        <p style={bodyStyle}>
          Selecting the installment plan creates a binding obligation to pay all installments according to the schedule. Failure to pay a scheduled installment may result in suspension of access and remains a debt owed in full.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>3. No refunds</h2>
        <p style={bodyStyle}>
          <strong>All payments are final and non-refundable.</strong> Read our full{" "}
          <a href="/refunds" style={{ color: "#ec5a1a" }}>Refund Policy</a> for complete details. By enrolling, you confirm you have read and accepted that policy.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>4. Intellectual property</h2>
        <p style={bodyStyle}>
          All program content — videos, templates, downloadable files, written lessons, community discussions, and the Hustle with Amin brand itself — is owned by us or licensed to us. You receive a personal, non-transferable, non-exclusive licence to access the content for your own learning. You may not:
        </p>
        <ul style={{ ...bodyStyle, paddingLeft: "1.25rem" }}>
          <li>Share, resell, redistribute, mirror, or republish any program content.</li>
          <li>Record live calls or share recordings with non-students.</li>
          <li>Use the content to create a competing course, coaching offer, or training product.</li>
          <li>Share your login or program access with anyone else.</li>
        </ul>
        <p style={bodyStyle}>
          Violations result in immediate termination of access with no refund, and we reserve the right to pursue legal remedies.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>5. Code of conduct in the community</h2>
        <p style={bodyStyle}>
          To remain in the WhatsApp / Discord community you agree to: be respectful to other students and to Amin; not spam or promote unrelated offers; not harass anyone; not share another student's information outside the group. We may remove you, without refund, for breaches of this code.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>6. Results disclaimer</h2>
        <p style={bodyStyle}>
          We do not guarantee any specific income, sale, or business outcome. The student wins shown on our website are real but not typical. Your results depend on your niche choice, effort, market conditions, and execution. Nothing on our website is a personalised financial, legal, or business advice.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>7. Third-party services</h2>
        <p style={bodyStyle}>
          The program teaches you to use third-party platforms such as Etsy, Canva, EverBee, eRank, Payoneer, Wise, Pinterest, and others. You are responsible for complying with their terms of service. We are not responsible for changes those platforms make to their policies, algorithms, or pricing.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>8. Limitation of liability</h2>
        <p style={bodyStyle}>
          To the maximum extent permitted by law, our total liability arising out of or relating to the Services is limited to the amount you paid us for the specific program in question. We are not liable for indirect, incidental, consequential, or punitive damages, including lost profits or lost revenue.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>9. Termination by us</h2>
        <p style={bodyStyle}>
          We may suspend or terminate your access for any breach of these Terms, the Code of Conduct, or our Refund Policy, with no refund. We may also discontinue any program at our discretion; in that case, students will be offered transfer to another cohort or product of equivalent value at our sole discretion.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>10. Governing law</h2>
        <p style={bodyStyle}>
          These Terms are governed by the laws of the Islamic Republic of Pakistan. Any dispute will be subject to the exclusive jurisdiction of the courts of Lahore.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>11. Changes</h2>
        <p style={bodyStyle}>
          We may update these Terms. The "Last updated" date at the top will reflect any change. Your continued use of the Services after an update constitutes acceptance.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>12. Contact</h2>
        <p style={bodyStyle}>
          Questions about these Terms? Email{" "}
          <a href="mailto:amin@hustlewithamin.com" style={{ color: "#ec5a1a" }}>amin@hustlewithamin.com</a>.
        </p>
      </section>
    </article>
  );
}
