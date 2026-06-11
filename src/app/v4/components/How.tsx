import { how } from "../content";

export function How() {
  return (
    <section id="how" className="section section-alt">
      <div className="container">
        <div className="narrow" style={{ padding: 0, textAlign: "center", margin: "0 auto 3.5rem" }}>
          <p className="eyebrow">{how.eyebrow}</p>
          <h2 className="h-2" style={{ marginTop: "1.25rem" }}>{how.headline}</h2>
        </div>
        <ul className="grid-3" style={{
          listStyle: "none", padding: 0, margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "2.5rem",
        }}>
          {how.steps.map((s) => (
            <li key={s.num}>
              <p className="serif" style={{ color: "var(--c-orange)", fontSize: "clamp(2.5rem, 2rem + 1.5vw, 3.75rem)", lineHeight: 1, margin: 0 }}>{s.num}</p>
              <h3 className="h-3" style={{ marginTop: "1rem", fontSize: "clamp(1.25rem, 1rem + 1vw, 1.65rem)" }}>{s.title}</h3>
              <p className="body" style={{ marginTop: "0.75rem" }}>{s.body}</p>
              <p style={{ marginTop: "0.75rem", fontWeight: 600, color: "var(--c-orange)", fontSize: "0.9rem" }}>{s.out}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
