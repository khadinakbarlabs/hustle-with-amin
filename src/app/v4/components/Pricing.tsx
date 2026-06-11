import { pricing, brand } from "../content";

export function Pricing() {
  return (
    <section id="pricing" className="section section-alt">
      <div className="container">
        <div className="narrow" style={{ padding: 0, textAlign: "center", margin: "0 auto 3rem" }}>
          <p className="eyebrow">{pricing.eyebrow}</p>
          <h2 className="h-2" style={{ marginTop: "1.25rem" }}>{pricing.headline}</h2>
          <p className="lead" style={{ marginTop: "1.25rem" }}>{pricing.sub}</p>
        </div>

        <div
          className="grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr)",
            gap: "1rem",
            maxWidth: 900, margin: "0 auto",
          }}
        >
          {/* Primary: $39.9 */}
          <div
            style={{
              background: "var(--c-ink)",
              color: "white",
              border: "2px solid var(--c-orange)",
              borderRadius: 16,
              padding: "2rem 1.75rem",
              position: "relative",
            }}
          >
            <span style={{
              position: "absolute", top: -12, left: 16,
              background: "var(--c-orange)", color: "white",
              fontSize: "0.7rem", fontWeight: 700,
              padding: "0.3rem 0.7rem", borderRadius: 999,
              letterSpacing: "0.1em", textTransform: "uppercase",
            }}>Beginner pick</span>

            <p className="eyebrow" style={{ color: "rgba(250,246,240,0.6)" }}>{pricing.primaryLabel}</p>
            <p style={{ marginTop: "0.75rem", fontSize: "clamp(2.5rem, 1.5rem + 2vw, 3.5rem)", fontWeight: 800, lineHeight: 1 }}>
              {pricing.primaryPrice}
            </p>
            <p style={{ marginTop: "0.5rem", opacity: 0.7, fontSize: "0.9rem" }}>{pricing.primarySub}</p>

            <ul style={{ marginTop: "1.5rem", listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {pricing.included.map((i) => (
                <li key={i} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                  <span aria-hidden style={{ color: "var(--c-orange)", fontWeight: 900, marginTop: 2 }}>✓</span>
                  <span style={{ color: "white", fontSize: "0.92rem" }}>{i}</span>
                </li>
              ))}
            </ul>

            <a
              href="/enroll"
              className="btn btn-orange btn-block btn-lg"
              style={{ marginTop: "1.75rem" }}
            >
              {pricing.primaryCta} →
            </a>
          </div>

          {/* Secondary: Mentorship */}
          <div
            style={{
              background: "white",
              color: "var(--c-ink)",
              border: "1px solid var(--c-line)",
              borderRadius: 16,
              padding: "2rem 1.75rem",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <p className="eyebrow">{pricing.secondaryLabel}</p>
            <p style={{ marginTop: "0.75rem", fontSize: "1.5rem", fontWeight: 800, lineHeight: 1.1 }}>
              Custom price <span className="muted" style={{ fontWeight: 400, fontSize: "1rem" }}>·</span>{" "}
              <span className="serif orange">on request</span>
            </p>
            <p className="muted" style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>{pricing.secondarySub}</p>

            <ul style={{ marginTop: "1.5rem", listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem", flex: 1 }}>
              {[
                "Private 1:1 calls with Amin",
                "Live niche audit on your shop",
                "Listing-by-listing feedback",
                "Priority WhatsApp replies",
                "Includes beginner system",
              ].map((b) => (
                <li key={b} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                  <span aria-hidden style={{ color: "var(--c-orange)", fontWeight: 900, marginTop: 2 }}>✓</span>
                  <span style={{ color: "var(--c-ink)", fontSize: "0.92rem" }}>{b}</span>
                </li>
              ))}
            </ul>

            <a
              href={brand.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-dark btn-block"
              style={{ marginTop: "1.75rem" }}
            >
              {pricing.secondaryCta} →
            </a>
          </div>
        </div>

        <p className="muted" style={{ textAlign: "center", marginTop: "2rem", fontSize: "0.85rem" }}>
          {pricing.spots} ·{" "}
          <a href="/refunds" className="orange" style={{ textDecoration: "underline" }}>{pricing.fine}</a>
        </p>
      </div>
    </section>
  );
}
