"use client";

import { useState } from "react";
import { faqs, brand } from "../content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="section">
      <div className="container narrow">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p className="eyebrow">Questions</p>
          <h2 className="h-2" style={{ marginTop: "1.25rem" }}>
            Honest answers, <span className="serif orange">no fine print.</span>
          </h2>
          <p className="lead" style={{ marginTop: "1.25rem" }}>
            Anything not covered? Email{" "}
            <a href={`mailto:${brand.email}`} className="orange" style={{ textDecoration: "underline" }}>{brand.email}</a>{" "}
            — Amin reads every message.
          </p>
        </div>

        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className={`acc-item ${isOpen ? "open" : ""}`}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%", background: "transparent", border: 0, cursor: "pointer",
                    padding: "1.5rem 0",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    gap: "1rem", textAlign: "left", color: "var(--c-ink)",
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: "1.05rem" }}>{f.q}</span>
                  <span aria-hidden className="acc-icon" style={{
                    width: 28, height: 28, borderRadius: 999,
                    background: "var(--c-line-soft)",
                    color: "var(--c-ink)",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.9rem", transition: "all 200ms",
                    flexShrink: 0,
                  }}>+</span>
                </button>
                <div style={{
                  display: "grid",
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  transition: "grid-template-rows 350ms var(--ease)",
                }}>
                  <div style={{ overflow: "hidden" }}>
                    <p className="body" style={{ margin: 0, paddingBottom: "1.5rem", paddingRight: "3rem" }}>{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
