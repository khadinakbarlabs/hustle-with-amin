import { aboutAmin, brand } from "../content";

/**
 * Amin portrait — placeholder via pravatar.cc (deterministic seed = real-looking face).
 * SWAP FOR REAL AMIN HEADSHOT before launch by replacing AMIN_PORTRAIT below
 * with `/amin.jpg` and dropping the file in /public/amin.jpg.
 */
const AMIN_PORTRAIT = "https://i.pravatar.cc/600?img=60";

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div
          className="grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 5fr) minmax(0, 7fr)",
            gap: "clamp(2rem, 2vw + 1.5rem, 4.5rem)",
            alignItems: "start",
          }}
        >
          {/* Portrait */}
          <div className="sticky-portrait" style={{ position: "sticky", top: 100 }}>
            <div style={{
              aspectRatio: "4/5",
              maxWidth: 380, width: "100%",
              borderRadius: 14,
              overflow: "hidden",
              position: "relative",
              border: "1px solid var(--c-line)",
              background: "var(--c-bg-alt)",
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={AMIN_PORTRAIT}
                alt="Amin — founder, Hustle with Amin"
                width={380}
                height={475}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  filter: "saturate(0.92) contrast(1.05)",
                }}
              />
              <div style={{
                position: "absolute", bottom: 14, left: 14, right: 14,
                padding: "0.6rem 0.85rem", background: "rgba(255,255,255,0.96)",
                borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "space-between",
                fontSize: "0.78rem",
                boxShadow: "0 8px 24px -12px rgba(21,17,13,0.18)",
              }}>
                <span style={{ fontWeight: 700, color: "var(--c-ink)" }}>@HustlewithAmin</span>
                <a href={brand.youtube} target="_blank" rel="noreferrer" className="orange" style={{ textDecoration: "none", fontWeight: 700 }}>
                  YouTube ↗
                </a>
              </div>
            </div>
            <p className="muted" style={{ fontSize: "0.78rem", marginTop: "1rem", maxWidth: 380 }}>
              Placeholder portrait — swap with real Amin headshot at <code style={{ fontFamily: "var(--f-mono)" }}>/public/amin.jpg</code>.
            </p>
          </div>

          {/* Letter */}
          <div>
            <p className="eyebrow">{aboutAmin.eyebrow}</p>
            <p className="lead" style={{ marginTop: "1.25rem", color: "var(--c-ink)", fontStyle: "italic" }}>
              {aboutAmin.intro}
            </p>
            <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {aboutAmin.paragraphs.map((p, i) => (
                <p key={i} className="body" style={{ margin: 0 }}>{p}</p>
              ))}
            </div>

            <dl style={{
              marginTop: "2.5rem", paddingTop: "2rem", borderTop: "1px solid var(--c-line)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "1.5rem",
            }}>
              {aboutAmin.stats.map((s) => (
                <div key={s.l}>
                  <dd className="stat-num">{s.v}</dd>
                  <dt className="stat-lbl">{s.l}</dt>
                </div>
              ))}
            </dl>

            <div style={{ marginTop: "2rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="btn btn-dark">
                Get on WhatsApp →
              </a>
              <a href={brand.youtube} target="_blank" rel="noreferrer" className="btn btn-ghost">
                Watch free videos ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 760px){ .v4 .sticky-portrait { position: static !important; } }`}</style>
    </section>
  );
}
