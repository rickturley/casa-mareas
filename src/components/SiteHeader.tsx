"use client";

import { useState } from "react";

const LINKS = [
  { href: "#tour", label: "Tour" },
  { href: "#estate", label: "The Estate" },
  { href: "#gallery", label: "Gallery" },
  { href: "#concierge", label: "Concierge" },
  { href: "#getting-here", label: "Getting Here" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top">
          <strong>Casa Mareas</strong>
          <span>Playa Encanto · Sonora</span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={`nav-links${open ? " open" : ""}`} aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-gold" href="#inquire" onClick={() => setOpen(false)}>
            Inquire Direct
          </a>
        </nav>
      </div>
    </header>
  );
}
