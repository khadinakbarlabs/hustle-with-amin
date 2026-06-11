"use client";

import { useState } from "react";
import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { Eyebrow } from "@/components/site/Eyebrow";
import { faqs } from "@/lib/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Section id="faq" tone="warm">
      <Container>
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <Eyebrow>Frequently asked</Eyebrow>
            <h2 className="serif text-[var(--text-h2)] mt-6 leading-[1.02]">
              Real questions{" "}
              <span className="italic text-[var(--color-coral)]">real students</span>{" "}
              asked before joining.
            </h2>
            <p className="mt-6 text-[var(--color-ink-soft)]">
              Anything missing? Email{" "}
              <a
                href="mailto:amin@hustlewithamin.com"
                className="text-[var(--color-ink)] underline decoration-[var(--color-coral)] underline-offset-4"
              >
                amin@hustlewithamin.com
              </a>{" "}
              — I read every message.
            </p>
          </div>

          <ul className="md:col-span-8 flex flex-col">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={f.q}
                  className="border-t border-[var(--color-line)] last:border-b"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="serif text-xl md:text-2xl text-[var(--color-ink)] leading-snug">
                      {f.q}
                    </span>
                    <span
                      className={`size-7 shrink-0 rounded-full border border-current/30 grid place-items-center transition-transform ${
                        isOpen
                          ? "rotate-45 bg-[var(--color-coral)] text-[var(--color-cream)] border-transparent"
                          : "text-[var(--color-ink)]"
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
                      <p className="pb-6 pr-12 text-[var(--color-ink-soft)] leading-relaxed">
                        {f.a}
                      </p>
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
