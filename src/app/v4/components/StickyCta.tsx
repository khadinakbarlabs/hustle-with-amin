import { stickyCta } from "../content";

export function StickyCta() {
  return (
    <a href="/enroll" className="sticky-cta" style={{ textDecoration: "none" }}>
      <div>
        <p style={{ margin: 0, fontWeight: 700, fontSize: "0.95rem" }}>{stickyCta.label}</p>
        <p style={{ margin: 0, fontSize: "0.72rem", opacity: 0.75 }}>{stickyCta.sub}</p>
      </div>
      <span style={{
        background: "var(--c-orange)", color: "white",
        padding: "0.55rem 1rem", borderRadius: 999, fontWeight: 700, fontSize: "0.9rem",
      }}>→</span>
    </a>
  );
}
