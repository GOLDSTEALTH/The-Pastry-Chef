import Image from "next/image";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="snap-lock-start relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[var(--hero-bg)] px-6 pt-[76px] pb-16 text-[var(--hero-ink)] md:px-12"
    >
      {/* Semantic heading for accessibility & SEO (visual title morphs in Navbar) */}
      <h1 className="sr-only">Safeena — The Pastry Chef</h1>

      {/* Contextual Editorial Atelier Backdrop with gentle scroll parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          src="/images/hero-atelier.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center will-change-transform"
          style={{
            opacity: "var(--hero-photo-opacity)",
            transform:
              "translate3d(0, calc(var(--hero-p, 0) * 14%), 0) scale(calc(1 + var(--hero-p, 0) * 0.05))",
          }}
        />
      </div>

      {/* Theme-adaptive editorial scrim (warm alabaster in Cream, deep couverture in Noir) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--hero-scrim)" }}
      />
      <div
        aria-hidden="true"
        className="editorial-grain pointer-events-none absolute inset-0 opacity-[0.06]"
      />

      {/* Architectural hairline frame positioned cleanly BELOW the top navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-[72px] bottom-5 border border-[var(--hero-border)] md:inset-x-10 md:top-[82px] md:bottom-8"
        style={{ opacity: "var(--hero-frame-opacity, 1)" }}
      >
        <span className="absolute -top-px -left-px h-5 w-5 border-t border-l border-[var(--accent)]" />
        <span className="absolute -top-px -right-px h-5 w-5 border-t border-r border-[var(--accent)]" />
        <span className="absolute -bottom-px -left-px h-5 w-5 border-b border-l border-[var(--accent)]" />
        <span className="absolute -bottom-px -right-px h-5 w-5 border-b border-r border-[var(--accent)]" />
      </div>

      {/* Side vertical edition markers (desktop only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[54%] left-10 hidden -translate-y-1/2 -rotate-90 text-[10px] uppercase tracking-[0.38em] text-[var(--hero-muted)] lg:block"
        style={{ opacity: "calc(var(--hero-frame-opacity, 1) * 0.65)" }}
      >
        Small-Batch Baking
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[54%] right-10 hidden -translate-y-1/2 rotate-90 text-[10px] uppercase tracking-[0.38em] text-[var(--hero-muted)] lg:block"
        style={{ opacity: "calc(var(--hero-frame-opacity, 1) * 0.65)" }}
      >
        Hand-Finished Daily
      </div>

      {/* Centered Editorial Layout Stack */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <div
          className="mb-8 flex items-center justify-center gap-2.5 text-[9px] uppercase whitespace-nowrap tracking-[0.2em] text-[var(--accent)] will-change-transform sm:mb-9 sm:gap-4 sm:text-[10px] sm:tracking-[0.38em]"
          style={{
            opacity: "var(--hero-content-opacity, 1)",
            transform: "translate3d(0, calc(var(--hero-p, 0) * -28px), 0)",
          }}
        >
          <span className="h-px w-5 shrink-0 bg-[var(--accent)]/60 sm:w-8" />
          <span>Artisan Bakehouse · Open Kitchen</span>
          <span className="h-px w-5 shrink-0 bg-[var(--accent)]/60 sm:w-8" />
        </div>

        {/* Exact-size wordmark visible on SSR so slow loads never flash blank; handed off to Navbar morph on hydration */}
        <div
          data-hero-ssr-lockup
          aria-hidden="true"
          className="pointer-events-none flex flex-col items-center gap-3 select-none sm:gap-4"
        >
          <span
            data-hero-top-anchor
            className="font-sans text-[12px] font-light uppercase whitespace-nowrap tracking-[0.42em] pl-[0.42em] text-[var(--accent)] sm:text-[13px] md:text-[14px]"
          >
            SAFEENA
          </span>
          <span
            data-hero-bottom-anchor
            className="font-serif text-[42px] leading-[0.98] font-normal whitespace-nowrap tracking-[-0.02em] text-[var(--hero-ink)] sm:text-[62px] md:text-[78px] lg:text-[94px]"
          >
            The Pastry Chef
          </span>
        </div>

        <p
          className="mt-7 max-w-2xl px-2 text-balance font-serif text-[16px] font-light italic tracking-[0.03em] text-[var(--hero-muted)] will-change-transform sm:mt-8 sm:px-0 sm:text-[20px] sm:tracking-[0.04em]"
          style={{
            opacity: "var(--hero-content-opacity, 1)",
            transform: "translate3d(0, calc(var(--hero-p, 0) * -22px), 0)",
          }}
        >
          Fine Pastry · Custom Cakes · Weekly Kitchen Tour
        </p>

        <div
          className="mt-11 flex flex-col items-center gap-4 will-change-transform sm:flex-row sm:gap-6"
          style={{
            opacity: "var(--hero-content-opacity, 1)",
            transform: "translate3d(0, calc(var(--hero-p, 0) * -18px), 0)",
          }}
        >
          <a
            href="#bespoke"
            className="group relative inline-flex min-w-[216px] items-center justify-center border border-[var(--accent)] bg-[var(--hero-bg)]/45 px-8 py-3.5 text-[11px] font-normal uppercase tracking-[0.26em] text-[var(--hero-ink)] backdrop-blur-xs transition-colors duration-300 hover:bg-[var(--accent)] hover:text-[var(--accent-on)]"
          >
            Explore the Craft
          </a>
          <a
            href="#kitchen-tour"
            className="group inline-flex min-w-[216px] items-center justify-center border border-[var(--hero-border)] bg-[var(--hero-bg)]/35 px-8 py-3.5 text-[11px] font-normal uppercase tracking-[0.26em] text-[var(--hero-ink)] opacity-90 backdrop-blur-xs transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:opacity-100"
          >
            The Weekly Tour
          </a>
        </div>
      </div>

      {/* Minimal Scroll Cue */}
      <a
        href="#atelier"
        aria-label="Scroll to the Atelier philosophy"
        style={{ opacity: "var(--hero-content-opacity, 1)" }}
        className="animate-scroll-cue absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.34em] text-[var(--hero-muted)] transition-colors hover:text-[var(--accent)] md:bottom-12"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.25} />
      </a>
    </section>
  );
}
