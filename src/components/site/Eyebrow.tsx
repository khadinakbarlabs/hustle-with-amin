import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  dot?: boolean;
  className?: string;
}

export function Eyebrow({ children, dot = true, className = "" }: EyebrowProps) {
  return (
    <span className={`eyebrow inline-flex items-center gap-2 ${className}`}>
      {dot ? (
        <span className="size-1.5 rounded-full bg-[var(--color-coral)]" aria-hidden />
      ) : null}
      {children}
    </span>
  );
}
