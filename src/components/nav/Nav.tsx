"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/site/Container";
import { Button } from "@/components/site/Button";
import { brand, navLinks } from "@/lib/content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--color-cream)]/85 backdrop-blur-md border-b border-[var(--color-line)]"
          : "bg-transparent"
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-baseline gap-2 group">
          <span className="serif text-2xl text-[var(--color-ink)] leading-none">
            Hustle
          </span>
          <span className="serif italic text-2xl text-[var(--color-coral)] leading-none">
            with Amin
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[var(--color-coral)] hover:after:w-full after:transition-all"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={brand.youtube}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
          >
            YouTube ↗
          </a>
          <Button href="#enroll" variant="ink" size="md">
            Join Batch 06
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-px w-6 bg-[var(--color-ink)] transition-transform ${
              open ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-[var(--color-ink)] transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-[var(--color-ink)] transition-transform ${
              open ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </button>
      </Container>

      {open ? (
        <div className="lg:hidden border-t border-[var(--color-line)] bg-[var(--color-cream)]">
          <Container className="py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-lg text-[var(--color-ink)] py-1"
              >
                {link.label}
              </Link>
            ))}
            <Button href="#enroll" variant="coral" size="md" className="mt-2 self-start">
              Join Batch 06
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
