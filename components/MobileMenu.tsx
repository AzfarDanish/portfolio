"use client";

import { useState } from "react";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Hamburger */}
      <button
        onClick={() => setOpen(!open)}
        className="relative z-50 w-8 h-8 flex flex-col items-center justify-center gap-1"
        aria-label="Menu"
      >
        <span className={`block w-5 h-px bg-ink transition-transform duration-200 ${open ? "rotate-45 translate-y-1.5" : ""}`} />
        <span className={`block w-5 h-px bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
        <span className={`block w-5 h-px bg-ink transition-transform duration-200 ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
      </button>

      {/* Frosted dropdown panel */}
      {open && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setOpen(false)}
        >
          {/* Frosted backdrop */}
          <div className="absolute inset-0 frost" />

          {/* Menu panel — drops from top */}
          <nav
            className="relative bg-white shadow-xl border-b border-[#e2e2e2] px-6 py-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-bold text-ink hover:text-blue transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 bg-ink text-white px-6 py-3 text-sm font-bold hover:bg-blue transition-colors"
              >
                Get your website
              </a>
            </div>
          </nav>

          {/* Frosted area below menu */}
          <div className="flex-1 frost" onClick={() => setOpen(false)} />
        </div>
      )}
    </>
  );
}
