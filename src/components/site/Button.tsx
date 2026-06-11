import type { ReactNode } from "react";
import Link from "next/link";

type Variant = "coral" | "ink" | "ghost" | "cream";
type Size = "md" | "lg";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-[var(--duration-fast)] ease-[var(--ease-out-expo)] will-change-transform active:scale-[0.98]";

const variants: Record<Variant, string> = {
  coral:
    "bg-[var(--color-coral)] text-[var(--color-cream)] hover:bg-[var(--color-coral-deep)] hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgba(231,82,55,0.55)]",
  ink:
    "bg-[var(--color-ink)] text-[var(--color-cream)] hover:bg-[var(--color-ink-soft)] hover:-translate-y-0.5",
  ghost:
    "bg-transparent border border-current/30 hover:bg-current/5 hover:-translate-y-0.5",
  cream:
    "bg-[var(--color-cream)] text-[var(--color-ink)] hover:bg-white hover:-translate-y-0.5",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-4 text-base",
};

export function Button({
  href,
  children,
  variant = "coral",
  size = "md",
  className = "",
  external = false,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
