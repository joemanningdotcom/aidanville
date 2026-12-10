"use client";

import { useLayoutEffect, useState } from "react";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

type ThemeName = "dark" | "light";

function applyTheme(theme: ThemeName) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
  localStorage.setItem("theme", theme);
  const color = theme === "light" ? "#FBF7EE" : "#1F3127";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme);
  window.dispatchEvent(new Event("themechange"));
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeName>("dark");

  useLayoutEffect(() => {
    const saved = localStorage.getItem("theme");
    const next: ThemeName = saved === "light" ? "light" : "dark";
    applyTheme(next);
    const sync = () => {
      const current = document.documentElement.getAttribute("data-theme");
      setTheme(current === "light" ? "light" : "dark");
    };
    sync();
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);

  const light = theme === "light";

  return (
    <button
      type="button"
      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-card text-gold ${focusRing}`}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      onClick={() => {
        const next: ThemeName = light ? "dark" : "light";
        applyTheme(next);
        setTheme(next);
      }}
    >
      {light ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}

function SunIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="3.25" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M11 2.5v2M11 17.5v2M2.5 11h2M17.5 11h2M4.8 4.8l1.4 1.4M15.8 15.8l1.4 1.4M17.2 4.8l-1.4 1.4M6.2 15.8l-1.4 1.4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M13.2 3.2a6.4 6.4 0 1 0 5.2 10.6A5.2 5.2 0 0 1 13.2 3.2z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}
