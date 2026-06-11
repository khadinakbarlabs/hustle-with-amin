/**
 * Runtime typography fix for v1 (/).
 * Tailwind v4 interprets `text-[var(--text-X)]` as a color utility instead of font-size.
 * We override via attribute selectors that match the literal generated class tokens.
 */
const CSS = `
[class~="text-[var(--text-hero)]"] { font-size: var(--text-hero) !important; color: inherit !important; }
[class~="text-[var(--text-h1)]"] { font-size: var(--text-h1) !important; color: inherit !important; }
[class~="text-[var(--text-h2)]"] { font-size: var(--text-h2) !important; color: inherit !important; }
[class~="text-[var(--text-h3)]"] { font-size: var(--text-h3) !important; color: inherit !important; }
[class~="text-[var(--text-lead)]"] { font-size: var(--text-lead) !important; color: inherit !important; }
`;

if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.setAttribute("data-typography-fix", "");
  style.textContent = CSS;
  document.head.appendChild(style);
}

export {};
