import type { ReactNode, ElementType } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  as?: ElementType;
  tone?: "cream" | "warm" | "ink" | "coffee";
}

const toneClass: Record<NonNullable<SectionProps["tone"]>, string> = {
  cream: "bg-[var(--color-cream)] text-[var(--color-ink)]",
  warm: "bg-[var(--color-cream-warm)] text-[var(--color-ink)]",
  ink: "bg-[var(--color-ink)] text-[var(--color-cream)]",
  coffee: "bg-[var(--color-coffee)] text-[var(--color-cream)]",
};

export function Section({
  id,
  children,
  className = "",
  as: Tag = "section",
  tone = "cream",
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={`relative grain py-[var(--space-section)] ${toneClass[tone]} ${className}`}
    >
      <div className="relative z-10">{children}</div>
    </Tag>
  );
}
