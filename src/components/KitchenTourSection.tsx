"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";

const tourSteps = [
  {
    number: "01",
    title: "Warm From the Deck",
    description:
      "Begin beside the stone ovens as laminated batches emerge—observing aroma, rise, and crust straight from the hearth.",
    label: "Opening Moment",
  },
  {
    number: "02",
    title: "The Marble Bench",
    description:
      "Step closer to the cool tempering stone for an unhurried look at precision folding, shaping, and quiet craftsmanship.",
    label: "At the Station",
  },
  {
    number: "03",
    title: "The Finishing Pass",
    description:
      "Conclude at the plating pass with complimentary tastings offered directly from the chef’s hands before final service.",
    label: "Tasting Close",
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
        className="relative overflow-hidden border-t border-[var(--border-alt)] bg-[var(--surface-alt)] px-6 py-24 text-[var(--ink-alt)] md:px-12 md:py-32 lg:px-16 lg:py-40"
      >
        {/* Subtle background grain */}
        <div
          aria-hidden="true"
          className="editorial-grain pointer-events-none absolute inset-0 opacity-[0.06]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px]">
          {/* Editorial Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-7 inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.36em] text-[var(--accent)]">
              <span className="h-px w-8 bg-[var(--accent)]/60" />
              <span>03 · Signature Experience</span>
              <span className="h-px w-8 bg-[var(--accent)]/60" />
            </div>

            <h2 className="font-serif text-[40px] leading-[1.06] font-light tracking-[-0.015em] sm:text-[54px] lg:text-[62px]">
              The Weekly{" "}
              <em className="font-light text-[var(--accent)]">Kitchen Walk</em>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-[1.9] font-light text-[var(--ink-alt-muted)]">
              Every week, we pause regular service for a quiet, guided walk
              through the open kitchen—moving from oven deck to finishing pass
              with complimentary tastings served along the way.
            </p>
          </div>

          {/* Wide Editorial Pass Frame */}
          <figure className="mt-16">
            <div className="group relative aspect-[16/9] w-full overflow-hidden border border-[var(--border-alt)] bg-[var(--photo-frame-bg)]">
              <Image
                src="/images/kitchen-tour-pass.jpg"
                alt="Intimate open pastry kitchen pass with honed marble counter, ceramic tasting plate, and softly glowing stone deck oven"
                fill
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: "var(--photo-vignette)" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-white/20 md:inset-6"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[var(--ink-alt-muted)]">
              <span>The Open Kitchen Pass · Concept Preview</span>
              <span>Evening Tasting Setting</span>
            </figcaption>
          </figure>

          {/* 3-Step Journey */}
          <div className="mt-16 grid grid-cols-1 border-t border-[var(--border-alt)] md:grid-cols-3 md:divide-x md:divide-[var(--border-alt)]">
            {tourSteps.map((step) => (
              <div
                key={step.number}
                className="group relative border-b border-[var(--border-alt)] py-10 md:px-9 md:py-12 first:md:pl-0 last:md:pr-0"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em]">
                  <span className="text-[var(--accent)]">{step.number}.</span>
                  <span className="text-[var(--ink-alt-muted)]">
                    {step.label}
                  </span>
                </div>

                <h3 className="mt-7 font-serif text-[30px] leading-[1.12] font-light tracking-[-0.01em] transition-colors duration-300 group-hover:text-[var(--accent)]">
                  {step.title}
                </h3>

                <p className="mt-4 text-[14px] leading-[1.85] font-light text-[var(--ink-alt-muted)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Next Weekly Session Card */}
          <div className="mt-16 border border-[var(--border-alt)] bg-[var(--surface-alt-subtle)] p-8 sm:p-12 lg:p-14">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.34em] text-[var(--accent)]">
                  Next Weekly Session
                </p>
                <h3 className="font-serif text-[30px] leading-[1.15] font-light sm:text-[38px]">
                  An Intimate Tasting Walk Through the Atelier
                </h3>
                <p className="text-[12px] uppercase tracking-[0.24em] text-[var(--ink-alt-muted)]">
                  Limited to 8 Guests &nbsp;·&nbsp; Complimentary Tasting Walk
                  &nbsp;·&nbsp; By Reservation
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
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
                  Request Recorded · Preview Mode
                </p>
                <h3
                  id="invite-modal-title"
                  className="mt-3 font-serif text-3xl font-light"
                >
                  Thank you, {name || "Guest"}
                </h3>
                <p className="mx-auto mt-4 max-w-sm text-[14px] leading-[1.8] font-light text-[var(--modal-muted)]">
                  Your inquiry for {guests}{" "}
                  {guests === "1" ? "guest" : "guests"} has been captured in
                  this client-side preview. When live, our concierge will reply
                  via {contact || "your contact details"}.
                </p>

                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-8 border border-[var(--modal-border)] px-8 py-3 text-[11px] uppercase tracking-[0.26em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Return to Atelier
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
                  Share your preferred contact details below. This MVP modal
                  confirms locally without sending data.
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
