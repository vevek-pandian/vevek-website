"use client";

import { useState } from "react";

const links = [
  { href: "/#leadership", label: "Leadership" },
  { href: "/#ai", label: "AI in production" },
  { href: "/#career", label: "Career" },
  { href: "/#writing", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="wrap">
        <a className="brand" href="/">
          <span className="mark">VP</span>
          Vevek Pandian
        </a>
        <nav className="nav" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hactions">
          <a className="btn primary sm" href="/#contact">
            Get in touch
          </a>
          <button
            className="menu"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#191918" strokeWidth="1.75" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <nav id="mobile-nav" className={`mobile-nav${open ? " open" : ""}`} aria-label="Mobile">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href="/#contact" onClick={() => setOpen(false)}>
          Get in touch
        </a>
      </nav>
    </header>
  );
}
