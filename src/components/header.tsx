"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { hero, nav } from "@/config/site";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header id="top" className="sticky top-0 z-40 border-t-[3px] border-t-gold border-b border-b-line bg-canvas">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
        <Link href="/" className={`inline-flex rounded-md ${focusRing}`}>
          <Logo priority />
        </Link>

        <div className="flex items-center gap-2 lg:gap-6">
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Sections">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md text-base font-semibold underline-offset-4 hover:underline ${focusRing}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <Link href="/#contact" className={`btn-solid hidden sm:inline-flex ${focusRing}`}>
            {hero.navCta}
          </Link>
          <button
            type="button"
            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-card text-ink lg:hidden ${focusRing}`}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        id="site-menu"
        aria-label="Sections"
        className={open ? "border-t border-line bg-canvas lg:hidden" : "hidden"}
      >
        <ul className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-3 sm:px-8">
          <li className="px-3 py-2">
            <ThemeToggle />
          </li>
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`block rounded-2xl px-3 py-3 text-lg font-semibold ${focusRing}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="/#contact"
              className={`btn-solid w-full ${focusRing}`}
              onClick={() => setOpen(false)}
            >
              {hero.cta}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M3 6.5h16M3 11h16M3 15.5h16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M5 5l12 12M17 5L5 17"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
