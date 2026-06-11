import { comparison } from "../content";

export function Comparison() {
  return (
    <section className="section">
      <div className="container">
        <div className="narrow" style={{ padding: 0, textAlign: "center", margin: "0 auto 3rem" }}>
          <p className="eyebrow">{comparison.eyebrow}</p>
          <h2 className="h-2" style={{ marginTop: "1.25rem" }}>{comparison.headline}</h2>
        </div>

        <div
          className="grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: "1rem",
            maxWidth: 900,
            margin: "0 auto",
          }}
        >
          {comparison.cols.map((col) => {
            const isPrimary = col.tone === "primary";
            return (
              <div
                key={col.title}
                style={{
                  background: isPrimary ? "var(--c-ink)" : "transparent",
                  color: isPrimary ? "white" : "var(--c-ink)",
                  border: "1px solid",
                  borderColor: isPrimary ? "var(--c-ink)" : "var(--c-line)",
                  borderRadius: 16,
                  padding: "1.75rem",
                }}
              >
                <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 800, letterSpacing: "-0.01em", color: isPrimary ? "var(--c-orange)" : "var(--c-muted)" }}>
                  {col.title}
                </h3>
                <ul style={{ marginTop: "1.25rem", listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  {col.rows.map((row) => (
                    <li key={row} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", lineHeight: 1.5, fontSize: "0.95rem" }}>
                      <span
                        aria-hidden
                        style={{
                          color: isPrimary ? "var(--c-orange)" : "var(--c-muted)",
                          fontWeight: 900,
                          marginTop: 2,
                          fontSize: "0.85rem",
                        }}
                      >
                        {isPrimary ? "✓" : "✕"}
                      </span>
                      <span style={{ color: isPrimary ? "white" : "var(--c-ink-soft)" }}>{row}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
