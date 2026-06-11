import Link from "next/link";
import { Container } from "@/components/site/Container";
import { Button } from "@/components/site/Button";
import { brand, footer, program } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative grain bg-[var(--color-coffee)] text-[var(--color-cream)] pt-24 pb-12 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-40 right-1/4 size-[460px] rounded-full bg-[var(--color-coral)]/20 blur-3xl"
      />
      <Container className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 pb-16 border-b border-[var(--color-cream)]/15">
          <div className="max-w-2xl">
            <p className="eyebrow text-[var(--color-cream)]/60">Last call</p>
            <h2 className="serif text-[var(--text-h1)] mt-6 leading-[0.98]">
              Your <span className="italic text-[var(--color-coral)]">Etsy shop</span>{" "}
              won't build itself. <br className="hidden md:inline" />
              Let's build it together — in 90 days.
            </h2>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <Button href="#enroll" variant="coral" size="lg">
              Enroll in Batch 06 →
            </Button>
            <a
              href={brand.youtube}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-[var(--color-cream)]/70 hover:text-[var(--color-cream)] text-center"
            >
              or watch a free lesson first ↗
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-10 pt-12">
          <div className="md:col-span-5">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="serif text-3xl">Hustle</span>
              <span className="serif italic text-3xl text-[var(--color-coral)]">
                with Amin
              </span>
            </Link>
            <p className="mt-4 text-[var(--color-cream)]/70 max-w-sm">
              {footer.tagline}
            </p>
            <p className="mt-2 text-sm text-[var(--color-cream)]/50">
              {footer.address}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-[var(--color-cream)]/60">Program</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <Link href="#curriculum" className="hover:text-[var(--color-coral)]">
                  Curriculum
                </Link>
              </li>
              <li>
                <Link href="#tools" className="hover:text-[var(--color-coral)]">
                  Tools
                </Link>
              </li>
              <li>
                <Link href="#proof" className="hover:text-[var(--color-coral)]">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-[var(--color-coral)]">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-[var(--color-cream)]/60">Follow</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={brand.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-coral)]"
                >
                  YouTube ↗
                </a>
              </li>
              <li>
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-coral)]"
                >
                  Instagram ↗
                </a>
              </li>
              <li>
                <a
                  href={brand.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-coral)]"
                >
                  WhatsApp ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-[var(--color-cream)]/60">Legal</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {footer.legal.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-[var(--color-coral)]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-[var(--color-cream)]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-[var(--color-cream)]/50">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          <p>
            {program.nextBatch} · {program.trial}
          </p>
        </div>
      </Container>
    </footer>
  );
}
