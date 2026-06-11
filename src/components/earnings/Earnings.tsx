import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { Eyebrow } from "@/components/site/Eyebrow";
import { earnings } from "@/lib/content";

export function Earnings() {
  return (
    <Section id="earnings" tone="ink">
      <Container>
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{earnings.eyebrow}</Eyebrow>
            <h2 className="serif text-[var(--text-h2)] mt-6 leading-[1.02] text-[var(--color-cream)]">
              {earnings.headline}
            </h2>
            <p className="mt-8 text-[var(--text-lead)] text-[var(--color-cream)]/70 max-w-xl">
              {earnings.intro}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="rounded-2xl border border-[var(--color-cream)]/15 p-6 bg-gradient-to-br from-[var(--color-coral)]/20 to-transparent">
              <span className="eyebrow text-[var(--color-cream)]/60">Common outcomes</span>
              <p className="serif italic text-2xl mt-3 leading-snug">
                $300 — $2,400<span className="text-[var(--color-cream)]/40"> /mo</span>
              </p>
              <p className="text-sm text-[var(--color-cream)]/60 mt-2">
                Reported by graduates of Batches 03–05 within 6 months. Effort and niche dependent. Some go far higher.
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--color-cream)]/10 rounded-2xl overflow-hidden border border-[var(--color-cream)]/10">
          {earnings.outcomes.map((o, i) => (
            <li
              key={o}
              className="bg-[var(--color-ink)] hover:bg-[var(--color-coffee-soft)] transition-colors p-6 flex gap-4 items-start"
            >
              <span className="font-mono text-xs text-[var(--color-coral)] pt-1">
                0{i + 1}
              </span>
              <p className="serif text-xl leading-snug text-[var(--color-cream)]">
                {o}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
