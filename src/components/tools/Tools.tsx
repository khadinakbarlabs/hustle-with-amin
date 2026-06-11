import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { Eyebrow } from "@/components/site/Eyebrow";
import { tools } from "@/lib/content";

export function Tools() {
  const track = [...tools.list, ...tools.list];

  return (
    <Section id="tools" tone="cream" className="!pb-[calc(var(--space-section)/2)]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 max-w-5xl">
          <div>
            <Eyebrow>{tools.eyebrow}</Eyebrow>
            <h2 className="serif text-[var(--text-h2)] mt-6 leading-[1.02]">
              {tools.headline}
            </h2>
          </div>
          <p className="text-[var(--color-ink-soft)] max-w-sm md:text-right">
            None of these are paywalled by us. Most are free or near-free. We show you the exact accounts to open.
          </p>
        </div>
      </Container>

      <div className="relative overflow-hidden" aria-hidden>
        <div className="marquee-track flex gap-4 whitespace-nowrap w-[200%]">
          {track.map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="px-6 py-3 rounded-full border border-[var(--color-line)] bg-[var(--color-cream)] text-[var(--color-ink)] font-medium text-sm shadow-[0_2px_0_var(--color-line)]"
            >
              {label}
            </span>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[var(--color-cream)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[var(--color-cream)] to-transparent" />
      </div>
    </Section>
  );
}
