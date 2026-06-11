import { footer, brand } from "../content";

export function Footer() {
  return (
    <footer style={{ padding: "3rem 0 5rem", borderTop: "1px solid var(--c-line)" }}>
      <div className="container" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <span style={{ display: "inline-flex", alignItems: "baseline", gap: 6, color: "var(--c-ink)" }}>
            <strong style={{ fontSize: "1rem" }}>Hustle</strong>
            <span className="serif orange" style={{ fontSize: "1.1rem" }}>with Amin</span>
          </span>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
            <a href={brand.youtube} target="_blank" rel="noreferrer" className="muted" style={{ fontSize: "0.85rem", textDecoration: "none" }}>YouTube ↗</a>
            <a href={brand.instagram} target="_blank" rel="noreferrer" className="muted" style={{ fontSize: "0.85rem", textDecoration: "none" }}>Instagram ↗</a>
            <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="muted" style={{ fontSize: "0.85rem", textDecoration: "none" }}>WhatsApp ↗</a>
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--c-line)", paddingTop: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <p className="muted" style={{ margin: 0, fontSize: "0.78rem" }}>{footer.copyright}</p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {footer.legal.map((l) => (
              <a key={l.label} href={l.href} className="muted" style={{ fontSize: "0.8rem", textDecoration: "none" }}>{l.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
