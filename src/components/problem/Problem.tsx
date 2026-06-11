import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { Eyebrow } from "@/components/site/Eyebrow";
import { problem } from "@/lib/content";

export function Problem() {
  return (
    <Section id="problem" tone="cream">
      <Container>
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <Eyebrow>{problem.eyebrow}</Eyebrow>
            <h2 className="serif text-[var(--text-h2)] mt-6 leading-[1.02]">
              {problem.headline}
            </h2>
          </div>

          <div className="md:col-span-7 md:col-start-6 flex flex-col gap-6">
            {problem.body.map((p, i) => (
              <p
                key={i}
                className="text-[var(--text-lead)] leading-relaxed text-[var(--color-ink-soft)]"
              >
                {p}
              </p>
            ))}

            <div className="mt-6 grid sm:grid-cols-2 gap-px bg-[var(--color-line)] rounded-2xl overflow-hidden border border-[var(--color-line)]">
              <div className="bg-[var(--color-cream-warm)] p-7">
                <p className="eyebrow text-[var(--color-muted)]">{problem.formula.oldLabel}</p>
                <p className="mt-3 text-[var(--color-ink)] leading-relaxed text-base line-through decoration-[var(--color-coral)] decoration-2">
                  {problem.formula.oldText}
                </p>
              </div>
              <div className="bg-[var(--color-ink)] text-[var(--color-cream)] p-7">
                <p className="eyebrow text-[var(--color-cream)]/70">
                  {problem.formula.newLabel}
                </p>
                <p className="mt-3 leading-relaxed text-base">{problem.formula.newText}</p>
              </div>
            </div>

            <p className="mt-4 serif text-[var(--text-h3)] text-[var(--color-ink)] leading-tight">
              {problem.closing}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
