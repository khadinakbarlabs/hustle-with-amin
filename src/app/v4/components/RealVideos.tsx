import { realVideos, brand } from "../content";

export function RealVideos() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="narrow" style={{ padding: 0, textAlign: "center", margin: "0 auto 3rem" }}>
          <p className="eyebrow">{realVideos.eyebrow}</p>
          <h2 className="h-2" style={{ marginTop: "1.25rem" }}>
            {realVideos.headline}
          </h2>
          <p className="lead" style={{ marginTop: "1.25rem" }}>{realVideos.sub}</p>
        </div>

        <ul style={{
          listStyle: "none",
          padding: 0,
          margin: "0 auto",
          maxWidth: 980,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1rem",
        }}>
          {realVideos.list.map((v) => (
            <li key={v.title}>
              <a
                href={brand.youtube}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "block",
                  background: "white",
                  border: "1px solid var(--c-line)",
                  borderRadius: 12,
                  padding: "1.25rem",
                  textDecoration: "none",
                  color: "var(--c-ink)",
                  transition: "border-color 200ms var(--ease), transform 200ms var(--ease)",
                  height: "100%",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.85rem" }}>
                  <span aria-hidden style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: "#ff0033", color: "white",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.7rem", fontWeight: 800,
                  }}>▶</span>
                  <span className="muted" style={{ fontSize: "0.75rem", fontFamily: "var(--f-mono)", letterSpacing: "0.08em" }}>
                    {v.duration} · {v.views} views
                  </span>
                </div>
                <p style={{ margin: 0, fontWeight: 600, fontSize: "0.95rem", lineHeight: 1.4 }}>
                  {v.title}
                </p>
                <p className="orange" style={{ margin: "0.85rem 0 0", fontSize: "0.85rem", fontWeight: 700 }}>
                  Watch on YouTube ↗
                </p>
              </a>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <a href={brand.youtube} target="_blank" rel="noreferrer" className="btn btn-ghost">
            See all 50 free videos on @HustlewithAmin ↗
          </a>
        </div>
      </div>
    </section>
  );
}
