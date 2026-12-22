"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandWordmark } from "./BrandWordmark";
import { ThemePreviewSwitcher } from "./ThemePreviewSwitcher";

const leftLinks = [
  { label: "Atelier", href: "#atelier" },
  { label: "Bespoke", href: "#bespoke" },
];

const rightLinks = [
  { label: "Kitchen Tour", href: "#kitchen-tour" },
  { label: "Inquire", href: "#inquire" },
];

const allLinks = [...leftLinks, ...rightLinks];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

interface MorphMetrics {
  navH: number;
  morphDistance: number;
  heroTopCenterY: number;
  heroBottomCenterY: number;
  targetTopCenterY: number;
  targetBottomCenterY: number;
  topH: number;
  bottomH: number;
  targetTopScale: number;
  targetBottomScale: number;
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const headerBgRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const topLineRef = useRef<HTMLSpanElement>(null);
  const bottomLineRef = useRef<HTMLSpanElement>(null);
  const metricsRef = useRef<MorphMetrics | null>(null);
  const rafRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const applyMorph = () => {
      const m = metricsRef.current;
      const topEl = topLineRef.current;
      const bottomEl = bottomLineRef.current;
      const bgEl = headerBgRef.current;
      const headerEl = headerRef.current;
      if (!m || !topEl || !bottomEl) return;

      const rawP = clamp(window.scrollY / m.morphDistance, 0, 1);
      // Responsive ease-out glide: reacts immediately on first scroll notch
      const ease = 1 - Math.pow(1 - rawP, 2.4);

      const topY =
        m.heroTopCenterY + (m.targetTopCenterY - m.heroTopCenterY) * ease;
      const topScale = 1 + (m.targetTopScale - 1) * ease;

      const bottomY =
        m.heroBottomCenterY +
        (m.targetBottomCenterY - m.heroBottomCenterY) * ease;
      const bottomScale = 1 + (m.targetBottomScale - 1) * ease;

      topEl.style.transform = `translate3d(-50%, ${topY - m.topH / 2}px, 0) scale(${topScale})`;
      topEl.style.opacity = "1";

      bottomEl.style.transform = `translate3d(-50%, ${bottomY - m.bottomH / 2}px, 0) scale(${bottomScale})`;
      bottomEl.style.opacity = "1";

      // Hand off cleanly from the SSR hero lockup in the exact same frame
      const ssrLockup = document.querySelector<HTMLElement>(
        "[data-hero-ssr-lockup]",
      );
      if (ssrLockup) {
        ssrLockup.style.visibility = "hidden";
      }

      const navOpacity = clamp((rawP - 0.52) / 0.48, 0, 1);
      if (bgEl) {
        bgEl.style.opacity = navOpacity.toFixed(3);
      }
      if (headerEl) {
        headerEl.dataset.morphed = rawP >= 0.85 ? "true" : "false";
      }

      const root = document.documentElement.style;
      root.setProperty("--hero-p", rawP.toFixed(4));
      root.setProperty(
        "--hero-content-opacity",
        clamp(1 - rawP * 2.0, 0, 1).toFixed(3),
      );
      root.setProperty(
        "--hero-frame-opacity",
        clamp(1 - rawP * 1.65, 0, 1).toFixed(3),
      );
    };

    const measure = () => {
      const topAnchor = document.querySelector("[data-hero-top-anchor]");
      const bottomAnchor = document.querySelector("[data-hero-bottom-anchor]");
      const topEl = topLineRef.current;
      const bottomEl = bottomLineRef.current;
      if (!topAnchor || !bottomAnchor || !topEl || !bottomEl) return;

      const scrollY = window.scrollY;
      const isDesktop = window.innerWidth >= 768;
      const navH = isDesktop ? 76 : 68;
      const navCenterY = navH / 2;

      const topRect = topAnchor.getBoundingClientRect();
      const bottomRect = bottomAnchor.getBoundingClientRect();

      const heroTopCenterY = topRect.top + scrollY + topRect.height / 2;
      const heroBottomCenterY =
        bottomRect.top + scrollY + bottomRect.height / 2;

      const topFontPx = parseFloat(getComputedStyle(topEl).fontSize) || 14;
      const bottomFontPx =
        parseFloat(getComputedStyle(bottomEl).fontSize) || 92;

      const targetTopFontPx = isDesktop ? 10 : 9.5;
      const targetBottomFontPx = isDesktop ? 20 : 18;

      metricsRef.current = {
        navH,
        morphDistance: Math.max(window.innerHeight - navH, 320),
        heroTopCenterY,
        heroBottomCenterY,
        targetTopCenterY: navCenterY - (isDesktop ? 12 : 10.5),
        targetBottomCenterY: navCenterY + (isDesktop ? 7.5 : 6.5),
        topH: topEl.offsetHeight || topRect.height,
        bottomH: bottomEl.offsetHeight || bottomRect.height,
        targetTopScale: targetTopFontPx / topFontPx,
        targetBottomScale: targetBottomFontPx / bottomFontPx,
      };

      applyMorph();
    };

    const scheduleUpdate = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        applyMorph();
      });
    };

    const handleResize = () => {
      measure();
    };

    measure();

    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) measure();
    });

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      alive = false;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header
        ref={headerRef}
        data-morphed="false"
        className="fixed inset-x-0 top-0 z-40 h-[68px] text-[var(--nav-ink)] md:h-[76px]"
      >
        {/* Frosted glass & hairline border fade in seamlessly as hero locks */}
        <div
          ref={headerBgRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 border-b border-[var(--nav-border)] bg-[var(--nav-frosted)] backdrop-blur-md transition-[background-color,border-color] duration-400"
        />

        <div className="relative z-10 mx-auto grid h-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-6 md:px-10 lg:px-16">
          {/* Left navigation */}
          <nav
            aria-label="Primary Left"
            className="hidden items-center gap-6 md:flex lg:gap-9"
          >
            {leftLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative whitespace-nowrap text-[11px] font-normal uppercase tracking-[0.24em] opacity-80 transition-opacity hover:opacity-100 lg:tracking-[0.26em]"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Mobile left menu toggle */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-current/20 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Menu className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>

          {/* Reserved center slot — filled seamlessly by the morphed hero wordmark */}
          <div aria-hidden="true" className="h-full w-[140px] md:w-[176px] lg:w-[210px]" />

          {/* Right navigation + Cream/Noir mode toggle */}
          <nav
            aria-label="Primary Right"
            className="hidden items-center justify-end gap-5 md:flex lg:gap-8"
          >
            {rightLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative whitespace-nowrap text-[11px] font-normal uppercase tracking-[0.24em] opacity-80 transition-opacity hover:opacity-100 lg:tracking-[0.26em]"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <ThemePreviewSwitcher className="shrink-0" />
          </nav>

          {/* Mobile right compact theme toggle */}
          <div className="flex justify-end md:hidden">
            <ThemePreviewSwitcher compact className="h-9 w-9 justify-center px-0" />
          </div>
        </div>
      </header>

      {/* Single unified Hero -> Navbar morphing wordmark (zero duplication) */}
      <a
        href="#top"
        onClick={scrollToTop}
        aria-label="Safeena — The Pastry Chef Home"
        className="pointer-events-none"
      >
        <span
          ref={topLineRef}
          style={{
            opacity: 0,
            transform: "translate3d(-50%, 0, 0) scale(1)",
            transformOrigin: "center center",
          }}
          className="pointer-events-auto fixed top-0 left-1/2 z-[45] font-sans text-[12px] font-light uppercase whitespace-nowrap tracking-[0.42em] pl-[0.42em] text-[var(--accent)] will-change-transform select-none sm:text-[13px] md:text-[14px]"
        >
          SAFEENA
        </span>
        <span
          ref={bottomLineRef}
          style={{
            opacity: 0,
            transform: "translate3d(-50%, 0, 0) scale(1)",
            transformOrigin: "center center",
          }}
          className="pointer-events-auto fixed top-0 left-1/2 z-[45] font-serif text-[42px] leading-[0.98] font-normal whitespace-nowrap tracking-[-0.02em] text-[var(--hero-ink)] transition-colors duration-400 will-change-transform select-none sm:text-[62px] md:text-[78px] lg:text-[94px]"
        >
          The Pastry Chef
        </span>
      </a>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          aria-label="Close menu backdrop"
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 bg-black/55 backdrop-blur-xs"
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          className={`relative flex h-full w-[min(86vw,360px)] flex-col justify-between border-r border-[var(--border-alt)] bg-[var(--surface-alt)] px-8 py-8 text-[var(--ink-alt)] transition-transform duration-400 ease-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[var(--border-alt)] pb-6">
            <BrandWordmark size="sm" accentTop />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-alt)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <X className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>

          <nav className="flex flex-col gap-7 py-10">
            {allLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline justify-between border-b border-[var(--border-alt)] pb-4 transition-colors hover:border-[var(--accent)]"
              >
                <span className="font-serif text-3xl font-light tracking-tight">
                  {link.label}
                </span>
                <span className="text-[10px] tracking-[0.28em] text-[var(--accent)]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between border-t border-[var(--border-alt)] pt-6">
            <div className="space-y-1 text-[10px] uppercase tracking-[0.22em] text-[var(--ink-alt-muted)]">
              <p>Open-Atelier Studio</p>
              <p className="text-[var(--accent)]">By Reservation Only</p>
            </div>
            <ThemePreviewSwitcher className="px-3 py-1.5" />
          </div>
        </aside>
      </div>
    </>
  );
}
