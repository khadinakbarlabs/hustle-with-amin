import { hero, brand } from "../content";

export function Hero() {
  return (
    <section id="top" className="section" style={{ paddingTop: "clamp(2.5rem, 1.5rem + 3vw, 4.5rem)", paddingBottom: 0 }}>
      <div className="container narrow" style={{ textAlign: "center" }}>
        <p className="eyebrow reveal">{hero.eyebrow}</p>
        <h1 className="h-hero reveal" style={{ marginTop: "1.25rem", animationDelay: "60ms" }}>
          {hero.headlineLead}{" "}
          <span className="serif underline-orange">{hero.headlineHighlight}</span>{" "}
          {hero.headlineTail}
        </h1>
        <p className="lead reveal" style={{ marginTop: "1.75rem", maxWidth: 620, marginInline: "auto", animationDelay: "120ms" }}>
          {hero.sub}
        </p>

        <div className="reveal" style={{ marginTop: "2.25rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem", animationDelay: "180ms" }}>
          <a href="/enroll" className="btn btn-orange btn-lg">{hero.ctaPrimary} →</a>
          <p className="muted" style={{ fontSize: "0.82rem", margin: 0 }}>{hero.ctaPrimaryNote}</p>
        </div>
      </div>

      {/* VSL */}
      <div className="container reveal" style={{ marginTop: "3rem", animationDelay: "240ms" }}>
        <div className="vsl">
          {/* play button + overlay */}
          <div aria-hidden style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            background: "linear-gradient(160deg, rgba(236,90,26,0.18) 0%, rgba(21,17,13,0.85) 100%)",
            padding: "1rem", textAlign: "center", gap: "1rem",
          }}>
            <button
              type="button"
              aria-label="Play video"
              style={{
                width: 84, height: 84,
                borderRadius: 999, background: "white", border: 0,
                color: "var(--c-orange)", fontSize: "1.8rem", cursor: "pointer",
                boxShadow: "0 18px 36px -12px rgba(0,0,0,0.5)",
              }}
            >▶</button>
            <p className="serif" style={{ color: "white", fontSize: "clamp(1.5rem, 1.2rem + 1vw, 2rem)", marginTop: "0.5rem", margin: 0, lineHeight: 1.2 }}>
              {hero.vslOverlayLine}
            </p>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.85rem", margin: 0, fontFamily: "var(--f-mono)", letterSpacing: "0.16em", textTransform: "uppercase" }}>
              {hero.vslOverlayKicker}
            </p>
          </div>
        </div>
      </div>

      {/* Bullets below VSL */}
      <div className="container" style={{ marginTop: "3rem", maxWidth: 880, marginInline: "auto" }}>
        <ul className="grid-3" style={{
          listStyle: "none", padding: 0, margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "1.5rem",
        }}>
          {hero.bullets.map((b) => (
            <li key={b.strong} style={{ textAlign: "left", paddingTop: "1.25rem", borderTop: "2px solid var(--c-ink)" }}>
              <p style={{ margin: 0, fontWeight: 800, color: "var(--c-ink)", fontSize: "1.05rem", lineHeight: 1.3 }}>{b.strong}</p>
              <p className="muted" style={{ margin: "0.4rem 0 0", fontSize: "0.9rem", lineHeight: 1.5 }}>{b.soft}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* YouTube proof line */}
      <div className="container" style={{ marginTop: "3rem", textAlign: "center" }}>
        <a href={brand.youtube} target="_blank" rel="noreferrer" className="muted" style={{ fontSize: "0.85rem", textDecoration: "underline", textUnderlineOffset: 4 }}>
          See Amin's free Etsy videos on YouTube ↗
        </a>
      </div>
    </section>
  );
}
