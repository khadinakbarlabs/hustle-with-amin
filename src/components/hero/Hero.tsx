"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/site/Container";
import { Button } from "@/components/site/Button";
import { Eyebrow } from "@/components/site/Eyebrow";
import { hero } from "@/lib/content";
import { fadeUp, stagger } from "@/lib/motion";

function renderWord(text: string, emphasis: "none" | "gold" | "coral" | "italic") {
  switch (emphasis) {
    case "gold":
      return <span className="gold-mark">{text}</span>;
    case "coral":
      return <span className="text-[var(--color-coral)]">{text}</span>;
    case "italic":
      return <em className="serif italic font-normal text-[var(--color-ink-soft)]">{text}</em>;
    default:
      return <>{text}</>;
  }
}

export function Hero() {
  return (
    <section className="relative grain overflow-hidden pt-10 pb-[var(--space-section)]">
      <div
        aria-hidden
        className="absolute -top-32 -right-40 size-[640px] rounded-full bg-[var(--color-coral)]/10 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-20 size-[480px] rounded-full bg-[var(--color-gold)]/20 blur-3xl"
      />

      <Container className="relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="flex flex-col items-start max-w-5xl"
        >
          <motion.div variants={fadeUp}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="serif mt-8 text-[var(--text-hero)] leading-[0.95] tracking-[-0.02em]"
          >
            {hero.headlineParts.map((part, i) => (
              <span key={i} className="inline-block mr-[0.25em]">
                {renderWord(part.text, part.emphasis)}
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-2xl text-[var(--text-lead)] text-[var(--color-ink-soft)] leading-relaxed"
          >
            {hero.sub}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <Button href={hero.primaryCta.href} variant="coral" size="lg">
              {hero.primaryCta.label}
              <span aria-hidden>→</span>
            </Button>
            <Button href={hero.secondaryCta.href} variant="ghost" size="lg" external>
              ▶ {hero.secondaryCta.label}
            </Button>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-10 w-full border-t border-[var(--color-line)] pt-8"
          >
            {hero.stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="eyebrow">{s.label}</dt>
                <dd className="serif text-3xl md:text-4xl mt-1 text-[var(--color-ink)]">
                  {s.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </Container>
    </section>
  );
}
