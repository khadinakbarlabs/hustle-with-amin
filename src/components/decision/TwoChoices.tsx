import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { Eyebrow } from "@/components/site/Eyebrow";
import { Button } from "@/components/site/Button";
import { twoChoices, program } from "@/lib/content";

export function TwoChoices() {
  return (
    <Section id="enroll" tone="cream">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>{twoChoices.eyebrow}</Eyebrow>
          <h2 className="serif text-[var(--text-h2)] mt-6 leading-[1.02]">
            {twoChoices.headline}
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          <div className="relative rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-cream-warm)] p-8 flex flex-col">
            <span className="eyebrow text-[var(--color-muted)]">
              {twoChoices.choice1.badge}
            </span>
            <ul className="mt-6 flex flex-col gap-4 flex-1">
              {twoChoices.choice1.points.map((p) => (
                <li
                  key={p}
                  className="flex gap-3 text-[var(--color-ink-soft)] line-through decoration-[var(--color-muted)]/40"
                >
                  <span aria-hidden>×</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-[var(--color-muted)]">
              Free. Comfortable. Same result as last year.
            </p>
          </div>

          <div className="relative rounded-[var(--radius-card)] bg-[var(--color-ink)] text-[var(--color-cream)] p-8 flex flex-col shadow-[0_30px_80px_-30px_rgba(231,82,55,0.4)]">
            <span className="absolute -top-3 left-8 inline-flex items-center gap-2 bg-[var(--color-coral)] text-[var(--color-cream)] text-xs font-mono tracking-widest uppercase px-3 py-1 rounded-full">
              <span className="size-1.5 rounded-full bg-[var(--color-cream)]" aria-hidden />
              Recommended
            </span>
            <span className="eyebrow text-[var(--color-cream)]/70">
              {twoChoices.choice2.badge}
            </span>
            <ul className="mt-6 flex flex-col gap-4 flex-1">
              {twoChoices.choice2.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="text-[var(--color-coral)]" aria-hidden>
                    ✓
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[var(--color-cream)]/15 flex flex-col gap-3">
              <div className="flex items-baseline gap-3">
                <span className="serif text-3xl">{program.priceEarly}</span>
                <span className="text-sm text-[var(--color-cream)]/60 line-through">
                  {program.priceFull}
                </span>
                <span className="text-xs font-mono uppercase text-[var(--color-coral)]">
                  Early bird
                </span>
              </div>
              <Button
                href={twoChoices.choice2.cta.href}
                variant="coral"
                size="lg"
                className="mt-3"
              >
                {twoChoices.choice2.cta.label} →
              </Button>
              <Button
                href={twoChoices.choice2.soft.href}
                variant="ghost"
                size="md"
                className="text-[var(--color-cream)]"
                external
              >
                {twoChoices.choice2.soft.label}
              </Button>
              <p className="text-xs text-[var(--color-cream)]/55 mt-1">
                {program.trial} · 2-installment plan available
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
