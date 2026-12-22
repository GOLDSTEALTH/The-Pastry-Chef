"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";

const tourSteps = [
  {
    number: "01",
    title: "Warm From the Deck",
    description:
      "Start by the ovens as trays of flaky pastry come out hot—crackling crust, melted butter, and fresh steam.",
    label: "First Stop",
  },
  {
    number: "02",
    title: "The Marble Bench",
    description:
      "Watch dough get folded, chocolate get tempered, and sponges get trimmed and stacked by hand.",
    label: "At the Bench",
  },
  {
    number: "03",
    title: "The Finishing Pass",
    description:
      "Finish right at the counter with a free tasting plate passed straight from the chef before it goes out.",
    label: "Tasting Table",
  },
];

export function KitchenTourSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [guests, setGuests] = useState("2");

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  const handleOpen = () => {
    setSubmitted(false);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="kitchen-tour"
        className="relative overflow-hidden border-t border-[var(--border-alt)] bg-[var(--surface-alt)] px-6 py-16 text-[var(--ink-alt)] md:px-12 md:py-24 lg:px-16 lg:py-28"
      >
        {/* Subtle background grain */}
        <div
          aria-hidden="true"
          className="editorial-grain pointer-events-none absolute inset-0 opacity-[0.06]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px]">
          {/* Wide Editorial Pass Frame with Centered Overlay Title & Intro */}
          <figure>
            <div className="group relative flex min-h-[380px] w-full items-center justify-center overflow-hidden border border-[var(--border-alt)] bg-[var(--photo-frame-bg)] px-8 py-16 sm:min-h-[440px] sm:px-14 lg:h-[clamp(440px,62svh,580px)]">
              <Image
                src="/images/kitchen-tour-pass.jpg"
                alt="Intimate open pastry kitchen pass with honed marble counter, ceramic tasting plate, and softly glowing stone deck oven"
                fill
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />

              {/* Warm espresso editorial scrim for crisp contrast in both Cream & Noir */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 76% 72% at 50% 50%, rgba(14, 11, 9, 0.64) 0%, rgba(14, 11, 9, 0.45) 56%, rgba(14, 11, 9, 0.68) 100%)",
                }}
              />

              {/* Architectural inner hairline frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 border border-[#f5efe6]/25 transition-all duration-700 group-hover:inset-5 sm:inset-5 md:inset-6 md:group-hover:inset-7"
              />

              {/* Centered Editorial Header */}
              <div className="relative z-10 mx-auto max-w-2xl text-center text-[#f5efe6]">
                <div className="mb-6 inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.36em] text-[#d4af6a]">
                  <span className="h-px w-8 bg-[#d4af6a]/70" />
                  <span>03 · Open Kitchen</span>
                  <span className="h-px w-8 bg-[#d4af6a]/70" />
                </div>

                <h2 className="font-serif text-[38px] leading-[1.05] font-light tracking-[-0.015em] sm:text-[54px] lg:text-[64px]">
                  The Weekly{" "}
                  <em className="font-light text-[#d4af6a]">Kitchen Walk</em>
                </h2>

                <p className="mx-auto mt-6 max-w-xl text-balance text-[14px] leading-[1.85] font-light text-[#f5efe6]/88 sm:text-[15.5px]">
                  Once a week, we open the kitchen for a relaxed walk from the
                  ovens to the pastry bench—with warm, free tastings along the
                  way.
                </p>
              </div>
            </div>
            <figcaption className="mt-3.5 flex flex-col items-center gap-1 text-center text-[10px] uppercase tracking-[0.26em] text-[var(--ink-alt-muted)] sm:flex-row sm:justify-between sm:text-left">
              <span>The Open Kitchen Pass · Concept Preview</span>
              <span>Evening Tasting Setting</span>
            </figcaption>
          </figure>

          {/* 3-Step Journey */}
          <div className="mt-14 grid grid-cols-1 border-t border-[var(--border-alt)] md:grid-cols-3 md:divide-x md:divide-[var(--border-alt)]">
            {tourSteps.map((step) => (
              <div
                key={step.number}
                className="group relative border-b border-[var(--border-alt)] py-10 text-center md:px-9 md:py-12 md:text-left first:md:pl-0 last:md:pr-0"
              >
                <div className="flex items-center justify-center gap-2.5 text-[10px] uppercase tracking-[0.3em] md:justify-between">
                  <span className="text-[var(--accent)]">{step.number}.</span>
                  <span aria-hidden="true" className="text-[var(--accent)]/60 md:hidden">
                    ·
                  </span>
                  <span className="text-[var(--ink-alt-muted)]">
                    {step.label}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-[30px] leading-[1.12] font-light tracking-[-0.01em] transition-colors duration-300 group-hover:text-[var(--accent)] md:mt-7">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3.5 max-w-md text-[14px] leading-[1.85] font-light text-[var(--ink-alt-muted)] md:mx-0 md:mt-4 md:max-w-none">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Next Weekly Session Card */}
          <div className="mt-14 border border-[var(--border-alt)] bg-[var(--surface-alt-subtle)] p-7 sm:p-10 md:mt-16 lg:p-14">
            <div className="flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:items-center lg:gap-10 lg:text-left">
              <div className="space-y-3.5 sm:space-y-4">
                <p className="text-[10px] uppercase tracking-[0.34em] text-[var(--accent)]">
                  Next Weekly Session
                </p>
                <h3 className="font-serif text-[30px] leading-[1.15] font-light text-balance sm:text-[38px]">
                  Come See the Kitchen at Work
                </h3>
                <p className="mx-auto max-w-md text-[11px] leading-[1.9] uppercase tracking-[0.22em] text-[var(--ink-alt-muted)] sm:text-[12px] sm:tracking-[0.24em] lg:mx-0 lg:max-w-none">
                  Limited to 8 Guests &nbsp;·&nbsp; Complimentary Tasting Walk
                  &nbsp;·&nbsp; By Reservation
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-center gap-3 lg:items-end">
                <button
                  type="button"
                  onClick={handleOpen}
                  className="group inline-flex items-center gap-3 border border-[var(--accent)] bg-[var(--accent)] px-8 py-4 text-[11px] font-normal uppercase tracking-[0.28em] text-[var(--accent-on)] transition-colors duration-300 hover:bg-transparent hover:text-[var(--ink-alt)]"
                >
                  <span>Request Invite</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </button>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[var(--ink-alt-muted)]">
                  Private Schedule Shared Upon Reply
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightweight Reservation Request Modal Stub */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="invite-modal-title"
        >
          <button
            type="button"
            aria-label="Close invitation modal"
            onClick={handleClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-xs"
          />

          <div className="relative z-10 w-full max-w-lg border border-[var(--modal-border)] bg-[var(--modal-bg)] p-8 text-[var(--modal-ink)] sm:p-11">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t border-l border-[var(--accent)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r border-b border-[var(--accent)]"
            />

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close dialog"
              className="absolute top-6 right-6 inline-flex h-9 w-9 items-center justify-center border border-[var(--modal-border)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <X className="h-4 w-4" strokeWidth={1.25} />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[var(--accent)] text-[var(--accent)]">
                  <Check className="h-5 w-5" strokeWidth={1.25} />
                </div>

                <p className="mt-6 text-[10px] uppercase tracking-[0.34em] text-[var(--accent)]">
                  Spot Requested
                </p>
                <h3
                  id="invite-modal-title"
                  className="mt-3 font-serif text-3xl font-light"
                >
                  Thank you, {name || "Guest"}
                </h3>
                <p className="mx-auto mt-4 max-w-sm text-[14px] leading-[1.8] font-light text-[var(--modal-muted)]">
                  We have noted your request for {guests}{" "}
                  {guests === "1" ? "guest" : "guests"}. We will reply with
                  upcoming dates via {contact || "your contact details"}.
                </p>

                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-8 border border-[var(--modal-border)] px-8 py-3 text-[11px] uppercase tracking-[0.26em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Back to Page
                </button>
              </div>
            ) : (
              <div>
                <p className="text-[10px] uppercase tracking-[0.34em] text-[var(--accent)]">
                  Weekly Kitchen Walk
                </p>
                <h3
                  id="invite-modal-title"
                  className="mt-3 font-serif text-3xl font-light sm:text-4xl"
                >
                  Request an Invitation
                </h3>
                <p className="mt-3 text-[13px] leading-[1.75] font-light text-[var(--modal-muted)]">
                  Leave your name and contact details below and we will confirm
                  the next open kitchen date.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div>
                    <label
                      htmlFor="invite-name"
                      className="block text-[10px] uppercase tracking-[0.28em] text-[var(--modal-muted)]"
                    >
                      Full Name
                    </label>
                    <input
                      id="invite-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full border-b border-[var(--modal-border)] bg-transparent pb-2.5 text-[14px] font-light outline-none transition-colors placeholder:opacity-45 focus:border-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="invite-contact"
                      className="block text-[10px] uppercase tracking-[0.28em] text-[var(--modal-muted)]"
                    >
                      Email or Phone
                    </label>
                    <input
                      id="invite-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="name@example.com or +00 0000 0000"
                      className="mt-2 w-full border-b border-[var(--modal-border)] bg-transparent pb-2.5 text-[14px] font-light outline-none transition-colors placeholder:opacity-45 focus:border-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="invite-guests"
                      className="block text-[10px] uppercase tracking-[0.28em] text-[var(--modal-muted)]"
                    >
                      Guest Count
                    </label>
                    <select
                      id="invite-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="mt-2 w-full border-b border-[var(--modal-border)] bg-[var(--modal-bg)] pb-2.5 text-[14px] font-light outline-none transition-colors focus:border-[var(--accent)]"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full border border-[var(--accent)] bg-[var(--accent)] px-8 py-3.5 text-[11px] uppercase tracking-[0.28em] text-[var(--accent-on)] transition-colors duration-300 hover:bg-transparent hover:text-[var(--modal-ink)]"
                    >
                      Submit Request
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
