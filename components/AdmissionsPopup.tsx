"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const DISMISS_KEY = "merishaw-admissions-popup-dismissed";
const SHOW_DELAY_MS = 7000;

/**
 * Dismissible admissions advert.
 *
 * Appears once per browser session (sessionStorage) after a short delay and
 * stays out of the way on admissions and admin routes. Closing it through any
 * path records the dismissal so it does not return until a new session.
 */
export default function AdmissionsPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isSuppressed =
    pathname.startsWith("/admissions") || pathname.startsWith("/admin");
  const isVisible = open && !isSuppressed;

  useEffect(() => {
    if (isSuppressed) return;
    if (window.sessionStorage.getItem(DISMISS_KEY) === "1") return;

    const timer = window.setTimeout(() => setOpen(true), SHOW_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [isSuppressed]);

  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      window.sessionStorage.setItem(DISMISS_KEY, "1");
      setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVisible]);

  function dismiss() {
    window.sessionStorage.setItem(DISMISS_KEY, "1");
    setOpen(false);
  }

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-brand-ink/60 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        dismiss();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="admissions-popup-title"
        className="relative grid w-full max-w-3xl overflow-hidden rounded-md bg-white shadow-premium md:grid-cols-[42%_58%]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close admissions advert"
          onClick={dismiss}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-ink shadow-card transition hover:bg-white hover:text-brand-burgundy"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative h-44 sm:h-56 md:h-full md:min-h-[26rem]">
          <Image
            src="/images/gallery-student-life-2.jpg"
            alt="Merishaw School student on campus"
            fill
            sizes="(min-width: 768px) 42vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-brand-ink/20 to-transparent" />
          <p className="absolute bottom-4 left-4 right-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
            Merishaw School · Home of the Boy Child
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-burgundy">
            2027 Intake · Admissions
          </p>
          <h2
            id="admissions-popup-title"
            className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl"
          >
            Admissions Ongoing
          </h2>
          <p className="mt-4 inline-flex items-center rounded-full bg-brand-gold/25 px-3 py-1 text-xs font-semibold text-brand-burgundy">
            Limited slots available
          </p>
          <p className="mt-4 text-sm leading-7 text-brand-muted">
            Places across our CBE pathways and Form 4 are filling up. Secure your
            son&apos;s place at Merishaw School and give him the chance to learn,
            lead and grow into a man of integrity and purpose.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              onClick={dismiss}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-burgundy px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-burgundy/90"
            >
              Enquire Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+254721303303"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-brand-line px-5 py-3 text-sm font-semibold text-brand-ink transition hover:border-brand-burgundy hover:text-brand-burgundy"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              0721 303 303
            </a>
          </div>
          <button
            type="button"
            onClick={dismiss}
            className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted underline-offset-4 transition hover:text-brand-burgundy hover:underline"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
