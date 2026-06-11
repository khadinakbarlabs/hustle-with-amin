import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy — Hustle with Amin",
  description: "All payments for Hustle with Amin programs are final and non-refundable.",
};

const sectionStyle = { marginTop: "2.5rem" } as const;
const h2Style = { fontSize: "1.4rem", fontWeight: 800, letterSpacing: "-0.01em", marginBottom: "0.75rem", color: "#15110d" } as const;
const bodyStyle = { color: "#3a342d", lineHeight: 1.7, fontSize: "1rem" } as const;

export default function RefundsPage() {
  return (
    <article>
      <p style={{ color: "#6f6760", fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "var(--font-geist-mono), monospace", margin: 0 }}>
        Last updated · May 28, 2026
      </p>
      <h1 style={{ fontSize: "clamp(2rem, 1.5rem + 2vw, 3rem)", fontWeight: 800, letterSpacing: "-0.02em", marginTop: "1rem", color: "#15110d", lineHeight: 1.1 }}>
        Refund Policy
      </h1>
      <p style={{ ...bodyStyle, marginTop: "1.25rem", fontSize: "1.075rem" }}>
        <strong>All payments are final. Hustle with Amin does not offer refunds, partial refunds, chargebacks, credits, or exchanges under any circumstances once payment is processed.</strong>
      </p>
      <p style={bodyStyle}>
        This policy applies to every product, program, cohort, downloadable resource, template pack, community-access fee, installment payment, and bundle sold under the Hustle with Amin brand.
      </p>

      <section style={sectionStyle}>
        <h2 style={h2Style}>1. Why this policy is strict</h2>
        <p style={bodyStyle}>
          Once you complete enrollment, you receive immediate access to the full program — every video, every template, every downloadable asset, and the private community. Because the content is digital, irrevocable, and immediately usable, refunds are not technically or commercially possible.
        </p>
        <p style={bodyStyle}>
          By enrolling, you confirm that you have read this policy, understood it, and accepted that no refund will be issued.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>2. Installment plans</h2>
        <p style={bodyStyle}>
          If you select the 3-month installment plan, you are agreeing to pay all three monthly installments. Missing a scheduled installment does not cancel the remaining balance. We may pause your community and program access until any missed installment is paid.
        </p>
        <p style={bodyStyle}>
          Cancelling an installment plan mid-way does not entitle you to a refund of installments already paid.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>3. Chargebacks and disputes</h2>
        <p style={bodyStyle}>
          Initiating a payment dispute or chargeback after enrollment is considered a breach of these terms. We will contest any chargeback with the full evidence of program access (login records, content download logs, community activity).
        </p>
        <p style={bodyStyle}>
          Students who initiate chargebacks are permanently removed from the program, the community, and any future cohorts, and may be reported to the relevant payment processors.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>4. Before you enroll — read this carefully</h2>
        <p style={bodyStyle}>
          We deliberately keep our marketing honest about effort, time commitment, and realistic outcomes. The program requires 2–3 hours per week for 8 weeks, plus your own work building your Etsy shop. Results vary based on niche, market conditions, effort, and execution.
        </p>
        <p style={bodyStyle}>
          We do not promise income, sales, or any specific dollar amount. Student results shared on our website are real but not typical, and are not a guarantee of your own outcome.
        </p>
        <p style={bodyStyle}>
          If you are not certain you want to commit, watch our 50+ free YouTube videos first at{" "}
          <a href="https://www.youtube.com/@HustlewithAmin-u9e" target="_blank" rel="noreferrer" style={{ color: "#ec5a1a" }}>
            youtube.com/@HustlewithAmin-u9e
          </a>
          . Do not enroll if you have any doubt.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>5. Exceptions</h2>
        <p style={bodyStyle}>
          There are no exceptions to this policy. Not for change of mind. Not for "I didn't have time". Not for "I didn't realise it would be hard". Not for any other reason.
        </p>
        <p style={bodyStyle}>
          The only situation in which we will issue a refund is if we, Hustle with Amin, are unable to deliver the program at all — for example, if the cohort is cancelled and not rescheduled. In that case, you would be offered a credit to a future cohort first, and a refund only if no future cohort is suitable.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={h2Style}>6. Contact</h2>
        <p style={bodyStyle}>
          For any questions about this policy <em>before</em> enrolling, email{" "}
          <a href="mailto:amin@hustlewithamin.com" style={{ color: "#ec5a1a" }}>amin@hustlewithamin.com</a>.
        </p>
        <p style={bodyStyle}>
          By clicking any "Apply", "Enroll", "Reserve seat", or payment button on our website, you confirm you have read, understood, and accepted this Refund Policy in full.
        </p>
      </section>
    </article>
  );
}
