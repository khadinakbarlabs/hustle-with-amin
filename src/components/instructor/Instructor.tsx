import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { Eyebrow } from "@/components/site/Eyebrow";
import { instructor } from "@/lib/content";

export function Instructor() {
  return (
    <Section id="instructor" tone="coffee">
      <Container>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 relative rounded-[var(--radius-card)] overflow-hidden bg-gradient-to-br from-[var(--color-coral)]/40 via-[var(--color-gold)]/30 to-[var(--color-plum)]/30">
              <div className="absolute inset-0 grid place-items-center">
                <span className="serif text-[140px] leading-none text-[var(--color-cream)]/90 italic">
                  Amin
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-[var(--color-cream)]/10 backdrop-blur-md border border-[var(--color-cream)]/15 rounded-xl px-4 py-3 flex items-center justify-between">
                <span className="text-[var(--color-cream)] text-sm">{instructor.handle}</span>
                <span className="font-mono text-xs text-[var(--color-cream)]/70">LIVE</span>
              </div>
            </div>

            <p className="mt-4 text-xs text-[var(--color-cream)]/50 max-w-md mx-auto lg:mx-0">
              Swap this placeholder for your headshot at <code className="font-mono">public/amin.jpg</code>.
            </p>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>{instructor.eyebrow}</Eyebrow>
            <h2 className="serif text-[var(--text-h2)] mt-6 leading-[1.02]">
              Hello, I'm{" "}
              <span className="italic text-[var(--color-coral)]">{instructor.name}.</span>{" "}
              <br className="hidden md:block" />
              {instructor.intro.replace("Hi, I'm Amin.", "").trim()}
            </h2>

            <div className="mt-8 flex flex-col gap-5 max-w-2xl">
              {instructor.body.map((p, i) => (
                <p key={i} className="text-[var(--color-cream)]/75 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[var(--color-cream)]/15 pt-8">
              {instructor.stats.map((s) => (
                <div key={s.label}>
                  <dt className="eyebrow text-[var(--color-cream)]/60">{s.label}</dt>
                  <dd className="serif text-3xl mt-1">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              {instructor.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-cream)]/20 hover:border-[var(--color-coral)] hover:text-[var(--color-coral)] transition-colors text-sm"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
