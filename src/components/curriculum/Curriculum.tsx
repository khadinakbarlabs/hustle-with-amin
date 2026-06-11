"use client";

import { useState } from "react";
import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { Eyebrow } from "@/components/site/Eyebrow";
import { curriculum } from "@/lib/content";

export function Curriculum() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="curriculum" tone="warm">
      <Container>
        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-4 md:sticky md:top-28 self-start">
            <Eyebrow>{curriculum.eyebrow}</Eyebrow>
            <h2 className="serif text-[var(--text-h2)] mt-6 leading-[1.02]">
              {curriculum.headline}
            </h2>

            <div className="mt-10 p-6 rounded-2xl border border-[var(--color-line)] bg-[var(--color-cream)]">
              <p className="eyebrow text-[var(--color-muted)]">Included bonuses</p>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-[var(--color-ink)]">
                {curriculum.bonus.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-[var(--color-coral)]" aria-hidden>
                      ⊕
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="md:col-span-8 flex flex-col">
            {curriculum.modules.map((m, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={m.index}
                  className="border-t border-[var(--color-line)] last:border-b"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start gap-6 py-7 text-left group"
                  >
                    <span className="font-mono text-sm text-[var(--color-muted)] pt-1.5 w-8 shrink-0">
                      {m.index}
                    </span>
                    <span className="flex-1">
                      <span className="serif text-[var(--text-h3)] block leading-tight text-[var(--color-ink)]">
                        {m.title}
                      </span>
                      <span className="block text-sm text-[var(--color-ink-soft)] mt-2 max-w-xl">
                        {m.summary}
                      </span>
                    </span>
                    <span
                      className={`mt-2 size-7 rounded-full border border-current/30 grid place-items-center text-[var(--color-ink)] transition-transform ${
                        isOpen
                          ? "rotate-45 bg-[var(--color-coral)] border-transparent text-[var(--color-cream)]"
                          : ""
                      }`}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="pl-14 pb-7 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-[var(--color-ink-soft)]">
                        {m.lessons.map((l) => (
                          <li key={l} className="flex gap-3">
                            <span className="text-[var(--color-coral)]" aria-hidden>
                              ›
                            </span>
                            <span>{l}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
