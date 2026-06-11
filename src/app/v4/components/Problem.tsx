import { problem } from "../content";

export function Problem() {
  return (
    <section className="section">
      <div className="narrow">
        <p className="eyebrow">{problem.eyebrow}</p>
        <h2 className="h-2" style={{ marginTop: "1.25rem" }}>{problem.headline}</h2>
        <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {problem.paragraphs.map((p, i) => (
            <p key={i} className="body" style={{ margin: 0 }}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
