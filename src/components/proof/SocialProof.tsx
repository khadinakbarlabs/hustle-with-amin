import { Container } from "@/components/site/Container";
import { socialProof } from "@/lib/content";

const palette = [
  "var(--color-coral)",
  "var(--color-teal)",
  "var(--color-gold)",
  "var(--color-plum)",
  "var(--color-coffee)",
  "var(--color-coral-deep)",
];

const initials = ["HZ", "BA", "SK", "DR", "MF", "UT"];

export function SocialProof() {
  return (
    <section
      aria-label="Community size"
      className="py-10 border-y border-[var(--color-line)] bg-[var(--color-cream-warm)]"
    >
      <Container className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-center -space-x-3">
          {socialProof.avatars.map((_, i) => (
            <span
              key={i}
              className="size-12 rounded-full ring-2 ring-[var(--color-cream-warm)] flex items-center justify-center text-[var(--color-cream)] text-sm font-medium"
              style={{ background: palette[i % palette.length] }}
              aria-hidden
            >
              {initials[i % initials.length]}
            </span>
          ))}
          <span className="size-12 rounded-full bg-[var(--color-ink)] ring-2 ring-[var(--color-cream-warm)] flex items-center justify-center text-[var(--color-cream)] text-xs font-mono">
            +{socialProof.count}
          </span>
        </div>

        <p className="text-sm md:text-base text-[var(--color-ink-soft)] max-w-md">
          <span className="font-medium text-[var(--color-ink)]">
            {socialProof.count} learners
          </span>{" "}
          — {socialProof.caption}.
        </p>
      </Container>
    </section>
  );
}
