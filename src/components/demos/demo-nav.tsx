"use client";

import { useState } from "react";

export function DemoNav({
  brand,
  links,
  cta,
}: {
  brand: string;
  links: { href: string; label: string }[];
  cta: { href: string; label: string };
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="demo-nav">
      <div className="demo-nav-inner">
        <a className="demo-brand" href="#top">
          {brand}
        </a>
        <button
          type="button"
          className="demo-nav-toggle"
          aria-expanded={open}
          aria-controls="demo-nav-links"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="demo-nav-links"
          className={open ? "demo-nav-links is-open" : "demo-nav-links"}
          aria-label="Primary"
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="demo-nav-cta" href={cta.href} onClick={() => setOpen(false)}>
            {cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
