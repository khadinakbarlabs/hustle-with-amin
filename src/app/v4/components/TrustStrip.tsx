import { trustBar } from "../content";

export function TrustStrip() {
  return (
    <section
      className="section-tight"
      style={{
        borderTop: "1px solid var(--c-line)",
        borderBottom: "1px solid var(--c-line)",
        marginTop: "5rem",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          flexWrap: "wrap",
        }}
      >
        <p
          className="muted"
          style={{
            margin: 0,
            fontSize: "0.85rem",
            fontFamily: "var(--f-mono)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          {trustBar.pre}
        </p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {trustBar.badges.map((b) => (
            <span key={b} className="pill">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
