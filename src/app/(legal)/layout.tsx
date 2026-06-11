import Link from "next/link";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        background: "#faf6f0",
        color: "#15110d",
        minHeight: "100vh",
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <header
        style={{
          borderBottom: "1px solid #e3dccf",
          padding: "1.1rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: "wrap",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <Link href="/v4" style={{ display: "inline-flex", alignItems: "baseline", gap: 6, color: "#15110d", textDecoration: "none" }}>
          <span style={{ fontWeight: 800 }}>Hustle</span>
          <span style={{
            fontFamily: "var(--font-instrument-serif), Georgia, serif",
            fontStyle: "italic",
            color: "#ec5a1a",
            fontSize: "1.1rem",
          }}>
            with Amin
          </span>
        </Link>
        <nav style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", fontSize: "0.85rem" }}>
          <Link href="/privacy" style={{ color: "#6f6760", textDecoration: "none" }}>Privacy</Link>
          <Link href="/terms" style={{ color: "#6f6760", textDecoration: "none" }}>Terms</Link>
          <Link href="/refunds" style={{ color: "#6f6760", textDecoration: "none" }}>Refunds</Link>
          <Link href="/v4" style={{ color: "#ec5a1a", textDecoration: "none", fontWeight: 600 }}>← Back to site</Link>
        </nav>
      </header>

      <main
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "clamp(2.5rem, 1.5rem + 3vw, 5rem) 1.5rem 4rem",
        }}
      >
        {children}
      </main>

      <footer style={{ borderTop: "1px solid #e3dccf", padding: "2rem 1.5rem", maxWidth: 1200, margin: "0 auto" }}>
        <p style={{ margin: 0, color: "#6f6760", fontSize: "0.78rem", textAlign: "center" }}>
          © 2026 Hustle with Amin · Lahore, Pakistan ·{" "}
          <a href="mailto:amin@hustlewithamin.com" style={{ color: "#ec5a1a", textDecoration: "none" }}>amin@hustlewithamin.com</a>
        </p>
      </footer>
    </div>
  );
}
