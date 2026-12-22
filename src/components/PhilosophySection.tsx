import Image from "next/image";

export function PhilosophySection() {
  return (
    <section
      id="atelier"
      className="snap-lock-start relative border-t border-[var(--border-primary)] bg-[var(--surface-primary)] px-6 py-14 text-[var(--ink-primary)] md:px-12 md:py-16 lg:flex lg:min-h-[calc(100svh-76px)] lg:items-center lg:px-16 lg:py-10"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Asymmetric Editorial Narrative (centered on mobile for symmetry) */}
        <div className="text-center lg:col-span-6 lg:pr-4 lg:text-left">
          <div className="mb-4 flex items-center justify-center gap-4 text-[10px] uppercase tracking-[0.36em] text-[var(--accent)] lg:justify-start">
            <span>01</span>
            <span className="h-px w-10 bg-[var(--accent)]/60" />
            <span>The Bakehouse</span>
          </div>

          <h2 className="font-serif text-[34px] leading-[1.06] font-light tracking-[-0.015em] text-balance sm:text-[42px] lg:text-[46px]">
            Baked fresh{" "}
            <em className="font-light text-[var(--accent)]">in the open</em>,
            never behind closed doors.
          </h2>

          <div className="mx-auto mt-5 h-px w-16 bg-[var(--border-primary)] lg:mx-0" />

          <p className="mx-auto mt-5 max-w-xl text-[14px] leading-[1.75] font-light text-[var(--ink-primary-muted)] lg:mx-0">
            Safeena’s kitchen runs around a single marble bench—working with
            real butter, tempered chocolate, and slow-rested doughs. Everything
            is baked in small batches so each crust, layer, and glaze gets the
            time it needs.
          </p>

          <p className="mx-auto mt-3.5 max-w-xl text-[14px] leading-[1.75] font-light text-[var(--ink-primary-muted)] lg:mx-0">
            Once a week, we welcome a small group straight into the kitchen to
            watch the ovens, smell the morning trays, and taste what is coming
            off the bench.
          </p>

          {/* Editorial metadata ledger — balanced 3-up row on mobile */}
          <dl className="mt-7 grid grid-cols-3 gap-x-3 gap-y-4 border-t border-[var(--border-primary)] pt-5 text-center sm:gap-x-8 lg:text-left">
            <div>
              <dt className="text-[9px] uppercase tracking-[0.24em] text-[var(--ink-primary-muted)] sm:text-[10px] sm:tracking-[0.28em]">
                Format
              </dt>
              <dd className="mt-1 font-serif text-[17px] leading-tight font-normal sm:text-xl">
                Open Kitchen
              </dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.24em] text-[var(--ink-primary-muted)] sm:text-[10px] sm:tracking-[0.28em]">
                Production
              </dt>
              <dd className="mt-1 font-serif text-[17px] leading-tight font-normal sm:text-xl">
                Small Batches
              </dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.24em] text-[var(--ink-primary-muted)] sm:text-[10px] sm:tracking-[0.28em]">
                Visits
              </dt>
              <dd className="mt-1 font-serif text-[17px] leading-tight font-normal sm:text-xl">
                By Booking
              </dd>
            </div>
          </dl>
        </div>

        {/* Compact Editorial Frame — sized so the entire section reads in one view */}
        <div className="lg:col-span-6 lg:pl-4">
          <figure className="mx-auto w-full max-w-[560px] lg:mr-0 lg:ml-auto">
            <div className="group relative aspect-[4/3] w-full overflow-hidden border border-[var(--border-primary)] bg-[var(--photo-frame-bg)] lg:aspect-auto lg:h-[clamp(300px,54svh,440px)]">
              <Image
                src="/images/philosophy-bench.jpg"
                alt="Pastry chef tempering dark couverture chocolate at the marble bench in natural atelier light"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-[50%_68%] transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              {/* Subtle editorial vignette & hairline inner frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: "var(--photo-vignette)" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 border border-white/25 transition-all duration-700 group-hover:inset-4.5"
              />
            </div>

            <figcaption className="mt-2.5 flex flex-col items-center gap-1 text-center text-[10px] uppercase tracking-[0.26em] text-[var(--ink-primary-muted)] sm:flex-row sm:justify-between sm:text-left">
              <span>Plate 01 · Concept Preview</span>
              <span>Chef at the Marble Bench</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
