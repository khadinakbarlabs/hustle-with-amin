import { topbar } from "../content";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap", textAlign: "center" }}>
        <span>{topbar.text}</span>
        <a href="#pricing" style={{ color: "var(--c-orange)", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>
          {topbar.cta}
        </a>
      </div>
    </div>
  );
}
