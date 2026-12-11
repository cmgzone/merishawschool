"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, X } from "lucide-react";
import { useSyncExternalStore } from "react";

const DISMISS_KEY = "merishaw-open-week-announcement-dismissed";
const DISMISS_EVENT = "merishaw:open-week-announcement-dismissed";
const OPEN_WEEK_HREF = "/news/merishaw-experience-open-week-december-2026";
const PHONE_DISPLAY = "0721 303 303";
const PHONE_HREF = "tel:+254721303303";

/** In-memory fallback for browsers where localStorage is unavailable. */
let dismissedInMemory = false;

function isDismissed() {
  if (dismissedInMemory) return true;

  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(DISMISS_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(DISMISS_EVENT, onStoreChange);
  };
}

function getSnapshot() {
  return isDismissed();
}

/** Hidden on the server and during hydration so markup always matches. */
function getServerSnapshot() {
  return true;
}

/**
 * Slim, dismissible Open Week announcement.
 *
 * Rendered above the navbar site-wide except on admin routes. Dismissal is
 * remembered in localStorage, and the bar renders nothing until the client
 * snapshot is available so there is no hydration mismatch.
 */
export default function AnnouncementBar() {
  const pathname = usePathname();
  const dismissed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  function dismiss() {
    dismissedInMemory = true;

    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage failures; the in-memory flag still hides the bar.
    }

    window.dispatchEvent(new Event(DISMISS_EVENT));
  }

  if (dismissed || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <aside
      aria-label="Open Week announcement"
      className="bg-brand-burgundy text-white"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-1.5 sm:gap-3 sm:px-6 lg:px-8">
        <Link
          href={OPEN_WEEK_HREF}
          aria-hidden="true"
          tabIndex={-1}
          className="shrink-0"
        >
          <Image
            src="/images/news/merishaw-open-week-2026-12-11.jpg"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="h-8 w-8 shrink-0 rounded-md border border-white/20 object-cover sm:h-10 sm:w-10"
          />
        </Link>

        <p className="min-w-0 flex-1 text-[11px] font-semibold leading-snug sm:text-xs">
          <span className="text-brand-gold">The Merishaw Experience</span>
          <span aria-hidden="true" className="mx-1.5 text-brand-gold">
            ·
          </span>
          <span>Open Week, 14–19 December</span>
          <Link
            href={OPEN_WEEK_HREF}
            className="ml-1.5 inline-flex items-center gap-1 whitespace-nowrap rounded-sm font-bold text-brand-gold underline decoration-brand-gold/60 underline-offset-2 transition hover:text-white hover:decoration-white focus:outline-none focus:ring-2 focus:ring-brand-gold sm:ml-2"
          >
            Reserve your space <span aria-hidden="true">→</span>
          </Link>
        </p>

        <a
          href={PHONE_HREF}
          className="hidden shrink-0 items-center gap-1.5 text-xs font-semibold text-white/85 transition hover:text-brand-gold sm:inline-flex"
        >
          <Phone aria-hidden="true" className="h-3 w-3" />
          {PHONE_DISPLAY}
        </a>

        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="-mr-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-gold"
        >
          <X aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
