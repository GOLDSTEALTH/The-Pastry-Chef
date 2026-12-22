import { Mail } from "lucide-react";
import { BrandWordmark } from "./BrandWordmark";

function InstagramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer
      id="inquire"
      className="relative border-t border-[var(--border-alt)] bg-[var(--surface-alt)] px-6 py-20 text-[var(--ink-alt)] md:px-12 md:py-24"
    >
      <div className="mx-auto flex max-w-[1320px] flex-col items-center text-center">
        <a
          href="#top"
          aria-label="Back to top — Safeena The Pastry Chef"
          className="transition-opacity duration-300 hover:opacity-80"
        >
          <BrandWordmark size="md" accentTop />
        </a>

        <p className="mt-7 text-[11px] uppercase tracking-[0.28em] text-[var(--ink-alt-muted)]">
          Private Atelier Studio &nbsp;·&nbsp; Hours &amp; Location Shared Upon
          Appointment
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
          <a
            href="#inquire"
            aria-label="Instagram placeholder link"
            className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.26em] text-[var(--ink-alt)] opacity-80 transition-colors hover:text-[var(--accent)] hover:opacity-100"
          >
            <InstagramGlyph />
            <span>Instagram</span>
          </a>
          <span
            aria-hidden="true"
            className="h-3 w-px bg-[var(--border-alt)]"
          />
          <a
            href="mailto:concierge@safeenapastry.example"
            className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.26em] text-[var(--ink-alt)] opacity-80 transition-colors hover:text-[var(--accent)] hover:opacity-100"
          >
            <Mail className="h-3.5 w-3.5" strokeWidth={1.25} />
            <span>Concierge</span>
          </a>
        </div>

        <div className="mt-12 w-full border-t border-[var(--border-alt)] pt-7 text-[10px] uppercase tracking-[0.26em] text-[var(--ink-alt-muted)]">
          © 2026 Safeena — The Pastry Chef. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
