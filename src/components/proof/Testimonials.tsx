import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { Eyebrow } from "@/components/site/Eyebrow";
import { testimonials } from "@/lib/content";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 text-[var(--color-coral)]" aria-label={`${count} out of 5`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} aria-hidden>
          ★
        </span>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <Section id="proof" tone="warm">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Eyebrow>Real students</Eyebrow>
            <h2 className="serif text-[var(--text-h2)] mt-6 leading-[1.02]">
              Pakistanis already <span className="coral-underline">getting paid</span> on Etsy.
            </h2>
          </div>
          <p className="text-[var(--color-ink-soft)] max-w-sm">
            Unfiltered DMs from the community. Names are real, screenshots are real, currency is USD.
          </p>
        </div>

        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              className="group relative bg-[var(--color-cream)] rounded-[var(--radius-card)] p-7 border border-[var(--color-line)] hover:border-[var(--color-coral)]/40 transition-colors flex flex-col"
              style={{ transform: i % 3 === 1 ? "translateY(18px)" : undefined }}
            >
              <Stars count={t.rating} />
              <p className="serif italic text-xl leading-snug mt-4 text-[var(--color-ink)]">
                “{t.quote}”
              </p>
              <div className="mt-auto pt-6 flex items-center gap-3">
                <span className="size-9 rounded-full bg-[var(--color-coral)]/15 text-[var(--color-coral-deep)] flex items-center justify-center text-xs font-medium">
                  {t.name
                    .split(" ")
                    .map((s) => s[0])
                    .join("")}
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-medium text-[var(--color-ink)]">{t.name}</p>
                  <p className="text-xs text-[var(--color-muted)]">{t.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
