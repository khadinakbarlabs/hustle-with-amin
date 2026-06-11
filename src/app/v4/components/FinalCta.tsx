import { finalCta } from "../content";

export function FinalCta() {
  return (
    <section id="enroll-cta" className="section section-dark" style={{ position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{
        position: "absolute", top: -100, right: -100,
        width: 420, height: 420,
        background: "radial-gradient(circle, rgba(236,90,26,0.35), transparent 65%)",
        pointerEvents: "none",
      }} />
      <div className="container narrow" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <p className="eyebrow" style={{ color: "var(--c-orange)" }}>{finalCta.kicker}</p>
        <h2 className="h-1" style={{ marginTop: "1.5rem", color: "white" }}>
          {finalCta.headline}
        </h2>
        <p className="lead" style={{ marginTop: "1.5rem", color: "rgba(250,246,240,0.75)" }}>{finalCta.sub}</p>
        <div style={{ marginTop: "2.25rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
          <a href="/enroll" className="btn btn-orange btn-lg" style={{ minWidth: 280 }}>
            {finalCta.cta} →
          </a>
          <p style={{ color: "rgba(250,246,240,0.55)", fontSize: "0.85rem", margin: 0 }}>{finalCta.note}</p>
        </div>
      </div>
    </section>
  );
}
