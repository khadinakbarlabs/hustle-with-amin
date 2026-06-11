import { results, testimonials, program } from "../content";

export function Results() {
  return (
    <section id="results" className="section">
      <div className="container">
        <div className="narrow" style={{ padding: 0, textAlign: "center", margin: "0 auto 3rem" }}>
          <p className="eyebrow">Real Pakistani sellers</p>
          <h2 className="h-2" style={{ marginTop: "1.25rem" }}>
            Verified students. <span className="serif orange">Real USD payouts.</span>
          </h2>
          <p className="lead" style={{ marginTop: "1.25rem" }}>
            Numbers below are USD payouts to Pakistani bank accounts — screenshot-verified inside the WhatsApp group.
            Not typical, not guaranteed, all visible to other members in real time.
          </p>
        </div>

        <ul style={{ listStyle: "none", padding: 0, margin: "0 auto 4rem", maxWidth: 880, borderTop: "1px solid var(--c-line)" }}>
          {results.map((r) => (
            <li key={r.name} className="result-row">
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={r.avatar}
                  alt=""
                  loading="lazy"
                  width={44}
                  height={44}
                  style={{ width: 44, height: 44, borderRadius: "999px", objectFit: "cover", background: "var(--c-line-soft)" }}
                />
                <div>
                  <p style={{ margin: 0, fontWeight: 700, color: "var(--c-ink)" }}>{r.name}</p>
                  <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>{r.niche} · {r.city}</p>
                </div>
              </div>
              <p className="muted" style={{ margin: 0, fontSize: "0.85rem", fontFamily: "var(--f-mono)", letterSpacing: "0.06em" }}>
                Verified Etsy seller
              </p>
              <p style={{ margin: 0, display: "flex", alignItems: "baseline", gap: "0.4rem", justifySelf: "end" }}>
                <strong className="orange" style={{ fontSize: "1.5rem", fontWeight: 800 }}>{r.amount}</strong>
                <span className="muted" style={{ fontSize: "0.85rem" }}>/ {r.amountWindow}</span>
              </p>
            </li>
          ))}
        </ul>

        <ul className="grid-3" style={{
          listStyle: "none", padding: 0, margin: "0 auto",
          maxWidth: 1080,
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "2rem",
        }}>
          {testimonials.map((t) => (
            <li key={t.name}>
              <p className="stars" style={{ marginBottom: "0.85rem" }}>★★★★★</p>
              <p className="serif" style={{ fontSize: "clamp(1.1rem, 1rem + 0.4vw, 1.35rem)", lineHeight: 1.4, color: "var(--c-ink)", margin: 0 }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div style={{ marginTop: "1.25rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.avatar}
                  alt=""
                  loading="lazy"
                  width={38}
                  height={38}
                  style={{ width: 38, height: 38, borderRadius: "999px", objectFit: "cover" }}
                />
                <div>
                  <p style={{ margin: 0, fontWeight: 700, color: "var(--c-ink)", fontSize: "0.92rem" }}>{t.name}</p>
                  <p className="muted" style={{ margin: 0, fontSize: "0.8rem" }}>{t.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: "3rem", textAlign: "center" }}>
          <p className="muted" style={{ fontSize: "0.9rem", maxWidth: 600, marginInline: "auto" }}>
            {program.studentsCommunity}+ community members watching live. Results screenshots posted in the #wins channel monthly.
          </p>
        </div>
      </div>
    </section>
  );
}
