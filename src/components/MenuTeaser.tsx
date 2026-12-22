import Image from "next/image";

const lookbookItems = [
  {
    index: "01",
    category: "Signature Entremets",
    caption:
      "Layered mousse cakes built with soft sponge, crisp bases, and clean hand-poured glazes.",
    image: "/images/lookbook-entremets.jpg",
    alt: "Sculpted dark espresso velvet entremet pastry on a matte ceramic pedestal",
  },
  {
    index: "02",
    category: "Laminated Viennoiserie",
    caption:
      "Butter-layered croissants and morning pastries folded by hand, rested overnight, and baked golden.",
    image: "/images/lookbook-viennoiserie.jpg",
    alt: "Artisanal golden laminated croissant sliced open to display honeycomb layers",
  },
  {
    index: "03",
    category: "Bespoke Commissions",
    caption:
      "Custom celebration and wedding cakes baked to order and finished by hand for your table.",
    image: "/images/lookbook-bespoke.jpg",
    alt: "Minimalist sculptural two-tier alabaster bespoke celebration cake on a travertine plinth",
  },
];

export function MenuTeaser() {
  return (
    <section
      id="bespoke"
      className="relative border-t border-[var(--border-primary)] bg-[var(--surface-primary)] px-6 py-24 text-[var(--ink-primary)] md:px-12 md:py-32 lg:px-16 lg:py-40"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-[var(--border-primary)] pb-12 text-center md:flex-row md:items-end md:gap-8 md:text-left">
          <div className="max-w-xl">
            <div className="mb-5 flex items-center justify-center gap-4 text-[10px] uppercase tracking-[0.36em] text-[var(--accent)] md:mb-6 md:justify-start">
              <span>02</span>
              <span className="h-px w-10 bg-[var(--accent)]/60" />
              <span>From the Kitchen</span>
            </div>
            <h2 className="font-serif text-[36px] leading-[1.08] font-light tracking-[-0.015em] text-balance sm:text-[50px]">
              Three Things We{" "}
              <em className="font-light text-[var(--accent)]">Do Best</em>
            </h2>
          </div>

          <p className="mx-auto max-w-sm text-[14px] leading-[1.8] font-light text-[var(--ink-primary-muted)] md:mx-0">
            Everything leaves the oven in small batches. Our bakes shift with
            the season and what is coming off the bench that week.
          </p>
        </div>

        {/* 3-Column Couture Lookbook Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
          {lookbookItems.map((item) => (
            <article key={item.index} className="group flex flex-col">
              {/* 3:4 Editorial Photograph Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border-primary)] bg-[var(--photo-frame-bg)]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: "var(--photo-vignette)" }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 border border-white/20 transition-all duration-500 group-hover:inset-4.5"
                />
                <span className="absolute top-6 left-6 bg-black/30 px-2 py-0.5 text-[9px] uppercase tracking-[0.28em] text-[#f5efe6] backdrop-blur-xs">
                  {item.index}
                </span>
              </div>

              {/* Category caption & animated hairline */}
              <div className="relative pt-6 text-center md:text-left">
                <div className="relative h-px w-full bg-[var(--border-primary)]">
                  <span className="absolute top-0 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-500 group-hover:w-full" />
                </div>

                <p className="mt-5 text-[10px] uppercase tracking-[0.3em] text-[var(--accent)]">
                  Discipline {item.index}
                </p>

                <h3 className="mt-2 font-serif text-[26px] leading-[1.15] font-normal tracking-[-0.01em]">
                  {item.category}
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-[14px] leading-[1.75] font-light text-[var(--ink-primary-muted)] md:mx-0 md:max-w-none">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
