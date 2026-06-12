"use client";
import { useState } from "react";
import { hero, brand } from "../content";

const YT_ID = "VyTcolMs36s";

export function Hero() {
  const [videoActive, setVideoActive] = useState(false);
  return (
    <section id="top" className="section" style={{ paddingTop: "clamp(2.5rem, 1.5rem + 3vw, 4.5rem)", paddingBottom: 0 }}>
      <div className="container narrow" style={{ textAlign: "center" }}>
        <p className="eyebrow reveal">{hero.eyebrow}</p>
        <h1 className="h-hero reveal" style={{ marginTop: "1.25rem", animationDelay: "60ms" }}>
          {hero.headlineLead}{" "}
          <span className="serif underline-orange">{hero.headlineHighlight}</span>{" "}
          {hero.headlineTail}
        </h1>
        <p className="lead reveal" style={{ marginTop: "1.75rem", maxWidth: 620, marginInline: "auto", animationDelay: "120ms" }}>
          {hero.sub}
        </p>

        <div className="reveal" style={{ marginTop: "2.25rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem", animationDelay: "180ms" }}>
          <a href="/enroll" className="btn btn-orange btn-lg">{hero.ctaPrimary} →</a>
          <p className="muted" style={{ fontSize: "0.82rem", margin: 0 }}>{hero.ctaPrimaryNote}</p>
        </div>
      </div>

      {/* VSL */}
      <div className="container reveal" style={{ marginTop: "3rem", animationDelay: "240ms" }}>
        <div className="vsl">
          {videoActive ? (
            <iframe
              src={`https://www.youtube.com/embed/${YT_ID}?autoplay=1&rel=0`}
              title={hero.vslOverlayLine}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
            />
          ) : (
            <>
              <style>{`
                @keyframes vsl-pulse {
                  0%   { transform: scale(1);   opacity: 0.6; }
                  100% { transform: scale(1.9); opacity: 0; }
                }
                .vsl-play-btn { transition: transform 180ms cubic-bezier(0.16,1,0.3,1); }
                .vsl-trigger:hover .vsl-play-btn { transform: scale(1.1); }
                .vsl-trigger:hover .vsl-overlay { background: linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(21,17,13,0.72) 60%, rgba(21,17,13,0.92) 100%) !important; }
              `}</style>
              <button
                type="button"
                aria-label="Play video"
                className="vsl-trigger"
                onClick={() => setVideoActive(true)}
                style={{
                  position: "absolute", inset: 0, width: "100%", height: "100%",
                  border: 0, padding: 0, cursor: "pointer", background: "none",
                }}
              >
                {/* thumbnail */}
                <img
                  src={`https://img.youtube.com/vi/${YT_ID}/maxresdefault.jpg`}
                  alt="Video thumbnail"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />

                {/* cinematic vignette overlay */}
                <span className="vsl-overlay" aria-hidden style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(21,17,13,0.60) 60%, rgba(21,17,13,0.88) 100%)",
                  transition: "background 200ms ease",
                }} />

                {/* centered play zone */}
                <span aria-hidden style={{
                  position: "absolute", inset: 0,
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  gap: "1.5rem", padding: "1.5rem", textAlign: "center",
                }}>
                  {/* play button with pulse rings */}
                  <span style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {/* pulse ring 1 */}
                    <span style={{
                      position: "absolute", width: 96, height: 96, borderRadius: 999,
                      border: "2px solid rgba(255,255,255,0.5)",
                      animation: "vsl-pulse 2s ease-out infinite",
                    }} />
                    {/* pulse ring 2 — delayed */}
                    <span style={{
                      position: "absolute", width: 96, height: 96, borderRadius: 999,
                      border: "2px solid rgba(255,255,255,0.35)",
                      animation: "vsl-pulse 2s ease-out infinite 0.7s",
                    }} />
                    {/* button face */}
                    <span className="vsl-play-btn" style={{
                      width: 80, height: 80, borderRadius: 999,
                      background: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      border: "1.5px solid rgba(255,255,255,0.4)",
                      color: "white", fontSize: "1.9rem",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
                      flexShrink: 0,
                      paddingLeft: "0.2em",
                    }}>▶</span>
                  </span>

                  {/* text block */}
                  <span style={{ display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "center" }}>
                    <span className="serif" style={{
                      color: "white", fontSize: "clamp(1.25rem, 1rem + 1.2vw, 1.9rem)",
                      lineHeight: 1.25, display: "block",
                      textShadow: "0 2px 16px rgba(0,0,0,0.5)",
                    }}>
                      {hero.vslOverlayLine}
                    </span>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: "0.5rem",
                      background: "rgba(255,255,255,0.12)",
                      backdropFilter: "blur(8px)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: 999, padding: "0.3rem 0.85rem",
                      color: "rgba(255,255,255,0.85)", fontSize: "0.78rem",
                      fontFamily: "var(--f-mono)", letterSpacing: "0.14em", textTransform: "uppercase",
                    }}>
                      <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--c-orange)", display: "inline-block" }} />
                      {hero.vslOverlayKicker}
                    </span>
                  </span>
                </span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Bullets below VSL */}
      <div className="container" style={{ marginTop: "3rem", maxWidth: 880, marginInline: "auto" }}>
        <ul className="grid-3" style={{
          listStyle: "none", padding: 0, margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "1.5rem",
        }}>
          {hero.bullets.map((b) => (
            <li key={b.strong} style={{ textAlign: "left", paddingTop: "1.25rem", borderTop: "2px solid var(--c-ink)" }}>
              <p style={{ margin: 0, fontWeight: 800, color: "var(--c-ink)", fontSize: "1.05rem", lineHeight: 1.3 }}>{b.strong}</p>
              <p className="muted" style={{ margin: "0.4rem 0 0", fontSize: "0.9rem", lineHeight: 1.5 }}>{b.soft}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* YouTube proof line */}
      <div className="container" style={{ marginTop: "3rem", textAlign: "center" }}>
        <a href={brand.youtube} target="_blank" rel="noreferrer" className="muted" style={{ fontSize: "0.85rem", textDecoration: "underline", textUnderlineOffset: 4 }}>
          See Amin's free Etsy videos on YouTube ↗
        </a>
      </div>
    </section>
  );
}
