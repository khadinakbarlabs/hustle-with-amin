import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { Eyebrow } from "@/components/site/Eyebrow";
import { skills } from "@/lib/content";

export function Skills() {
  return (
    <Section id="skills" tone="cream">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>{skills.eyebrow}</Eyebrow>
          <h2 className="serif text-[var(--text-h2)] mt-6 leading-[1.02]">
            {skills.headline}
          </h2>
          <p className="mt-6 text-[var(--text-lead)] text-[var(--color-ink-soft)]">
            {skills.sub}
          </p>
        </div>

        <ul className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-line)] border border-[var(--color-line)] rounded-2xl overflow-hidden">
          {skills.items.map((s, i) => (
            <li
              key={s.title}
              className="bg-[var(--color-cream)] p-7 flex flex-col group hover:bg-[var(--color-cream-warm)] transition-colors"
            >
              <span className="font-mono text-xs text-[var(--color-muted)]">
                0{i + 1}
              </span>
              <h3 className="serif text-2xl mt-4 text-[var(--color-ink)] leading-tight">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                {s.body}
              </p>
              <span
                className="mt-6 h-px w-8 bg-[var(--color-coral)] origin-left scale-x-50 group-hover:scale-x-100 transition-transform"
                aria-hidden
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
