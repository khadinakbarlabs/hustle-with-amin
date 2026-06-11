"use client";

import { useEffect, useState } from "react";
import { navLinks } from "../content";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: scrolled ? "rgba(250, 246, 240, 0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid var(--c-line)" : "1px solid transparent",
        transition: "all 220ms var(--ease)",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1.1rem 0", gap: "1rem" }}>
        <a href="#top" style={{ display: "inline-flex", alignItems: "baseline", gap: 6, color: "var(--c-ink)", textDecoration: "none" }}>
          <span style={{ fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.01em" }}>Hustle</span>
          <span className="serif orange" style={{ fontSize: "1.15rem", letterSpacing: "-0.01em" }}>with Amin</span>
        </a>

        <nav className="hidden lg:flex" style={{ gap: "2rem", alignItems: "center" }}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="nav-link" style={{ color: "var(--c-ink-soft)", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>{l.label}</a>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <a href="/enroll" className="btn btn-orange" style={{ padding: "0.65rem 1.2rem", fontSize: "0.875rem" }}>Apply →</a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden"
            style={{ display: "inline-flex", flexDirection: "column", gap: 4, background: "transparent", border: 0, padding: 8, cursor: "pointer" }}
          >
            <span style={{ width: 22, height: 1.5, background: "var(--c-ink)", transition: "transform 200ms", transform: open ? "translateY(5px) rotate(45deg)" : "none" }} />
            <span style={{ width: 22, height: 1.5, background: "var(--c-ink)", opacity: open ? 0 : 1 }} />
            <span style={{ width: 22, height: 1.5, background: "var(--c-ink)", transition: "transform 200ms", transform: open ? "translateY(-5px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="lg:hidden" style={{ borderTop: "1px solid var(--c-line)", background: "var(--c-bg)" }}>
          <div className="container" style={{ padding: "1.25rem 1.5rem 2rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ color: "var(--c-ink)", textDecoration: "none", fontSize: "1.05rem", padding: "0.6rem 0" }}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}

      <style>{`.v4 .nav-link:hover { color: var(--c-orange) !important; }`}</style>
    </header>
  );
}
