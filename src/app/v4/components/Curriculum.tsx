"use client";

import { useState } from "react";
import { curriculum, bonuses, program } from "../content";

export function Curriculum() {
  const [open, setOpen] = useState<string | null>("01");
  return (
    <section id="curriculum" className="section section-alt">
      <div className="container">
        <div className="narrow" style={{ padding: 0, textAlign: "center", margin: "0 auto 3rem" }}>
          <p className="eyebrow">What&rsquo;s inside</p>
          <h2 className="h-2" style={{ marginTop: "1.25rem" }}>
            {program.modules} modules. {program.lessons} lessons. <span className="serif orange">{program.hours} hours.</span>
          </h2>
          <p className="lead" style={{ marginTop: "1.25rem" }}>
            Every module ends with a concrete outcome — not just &ldquo;knowledge&rdquo;. By week 8 you&rsquo;ve launched, gotten your first sale, and built a system you can scale.
          </p>
        </div>

        <ul style={{ listStyle: "none", padding: 0, margin: "0 auto", maxWidth: 800 }}>
          {curriculum.map((m) => {
            const isOpen = open === m.num;
            return (
              <li key={m.num} className={`acc-item ${isOpen ? "open" : ""}`}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : m.num)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%", background: "transparent", border: 0, cursor: "pointer",
                    padding: "1.5rem 0",
                    display: "flex", alignItems: "center", gap: "1.25rem", textAlign: "left",
                    color: "var(--c-ink)",
                  }}
                >
                  <span className="serif" style={{ color: "var(--c-orange)", fontSize: "1.75rem", lineHeight: 1, minWidth: 44 }}>{m.num}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ margin: 0, fontSize: "clamp(1.05rem, 0.9rem + 0.6vw, 1.25rem)", fontWeight: 700 }}>{m.title}</h3>
                    {isOpen ? <p className="muted" style={{ margin: "0.5rem 0 0", fontSize: "0.92rem" }}>{m.outcome}</p> : null}
                  </div>
                  <span className="muted" style={{ fontSize: "0.78rem", whiteSpace: "nowrap", fontFamily: "var(--f-mono)" }}>
                    {m.lessons} · {m.hours}h
                  </span>
                  <span aria-hidden className="acc-icon" style={{
                    width: 28, height: 28, borderRadius: 999,
                    background: "var(--c-line-soft)",
                    color: "var(--c-ink)",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.9rem", transition: "all 200ms",
                  }}>+</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div style={{ marginTop: "4rem", maxWidth: 800, marginInline: "auto", paddingTop: "2.5rem", borderTop: "1px solid var(--c-line)" }}>
          <p className="eyebrow" style={{ color: "var(--c-orange)" }}>+ Included with enrollment</p>
          <h3 className="h-3" style={{ marginTop: "1rem" }}>{bonuses.length} bonuses, free with the program.</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: "1.5rem 0 0", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {bonuses.map((b) => (
              <li key={b} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", color: "var(--c-ink)" }}>
                <span aria-hidden style={{ color: "var(--c-orange)", fontWeight: 900, marginTop: 2 }}>+</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
