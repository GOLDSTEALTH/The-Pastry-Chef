import Image from "next/image";

export function PhilosophySection() {
  return (
    <section
      id="atelier"
      className="snap-lock-start relative border-t border-[var(--border-primary)] bg-[var(--surface-primary)] px-6 py-24 text-[var(--ink-primary)] md:px-12 md:py-32 lg:px-16 lg:py-40"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Asymmetric Editorial Narrative */}
        <div className="lg:col-span-6 lg:pr-8">
          <div className="mb-8 flex items-center gap-4 text-[10px] uppercase tracking-[0.36em] text-[var(--accent)]">
            <span>01</span>
            <span className="h-px w-10 bg-[var(--accent)]/60" />
            <span>The Open Atelier</span>
          </div>

          <h2 className="font-serif text-[40px] leading-[1.08] font-light tracking-[-0.015em] sm:text-[52px] lg:text-[58px]">
            Pastry shaped in{" "}
            <em className="font-light text-[var(--accent)]">quiet daylight</em>,
            never behind a closed door.
          </h2>

          <div className="mt-8 h-px w-16 bg-[var(--border-primary)]" />

          <p className="mt-8 max-w-xl text-[15px] leading-[1.9] font-light text-[var(--ink-primary-muted)]">
            Conceived as an unhurried studio rather than a storefront, Safeena
            works around a single marble bench where classical French discipline
            meets modern restraint. Every commission is composed in small
            numbers—allowing temperature, lamination, and glaze to dictate the
            rhythm of the day.
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-[1.9] font-light text-[var(--ink-primary-muted)]">
            Once a week, the atelier doors open quietly to a handful of guests
            to witness the ovens, the tempering stone, and the final pass
            before anything leaves the table.
          </p>

          {/* Editorial metadata ledger */}
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border-primary)] pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-primary-muted)]">
                Format
              </dt>
              <dd className="mt-2 font-serif text-xl font-normal">
                Open Atelier
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-primary-muted)]">
                Production
              </dt>
              <dd className="mt-2 font-serif text-xl font-normal">
                Small Batch
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-primary-muted)]">
                Access
              </dt>
              <dd className="mt-2 font-serif text-xl font-normal">
                By Reservation
              </dd>
            </div>
          </dl>
        </div>

        {/* 4:5 Editorial Portrait Frame */}
        <div className="lg:col-span-6 lg:pl-6">
          <figure className="mx-auto max-w-[520px] lg:mr-0 lg:ml-auto">
            <div className="group relative aspect-[4/5] w-full overflow-hidden border border-[var(--border-primary)] bg-[var(--photo-frame-bg)]">
              <Image
                src="/images/philosophy-bench.jpg"
                alt="Pastry chef tempering dark couverture chocolate at the marble bench in natural atelier light"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              {/* Subtle editorial vignette & hairline inner frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: "var(--photo-vignette)" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-white/25 transition-all duration-700 group-hover:inset-5"
              />
            </div>

            <figcaption className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[var(--ink-primary-muted)]">
              <span>Plate 01 · Concept Preview</span>
              <span>Chef at the Marble Bench</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
