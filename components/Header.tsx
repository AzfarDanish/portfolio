"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Awards", href: "#awards" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-[#111111]/92 backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10 lg:px-16 h-[72px]">
          <a
            href="#top"
            className="font-display text-[1.35rem] tracking-wide text-paper leading-none"
            aria-label="Azfar Danish home"
          >
            AZFAR
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.75rem] tracking-[0.18em] uppercase text-[#B8B8B3] hover:text-paper transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.75rem] tracking-[0.18em] uppercase text-[#B8B8B3] hover:text-paper transition-colors duration-200"
            >
              GitHub
            </a>
            <a
              href={`mailto:${profile.links.email.replace("mailto:", "")}`}
              className="text-[0.75rem] tracking-[0.18em] uppercase text-ink bg-lime px-4 py-2.5 font-semibold hover:bg-[#d7ff5a] transition-colors duration-200"
            >
              Say hello
            </a>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden relative w-10 h-10 flex flex-col items-end justify-center gap-[6px]"
          >
            <span
              className={`block h-[1.5px] bg-paper transition-all duration-300 origin-center ${
                open ? "w-6 translate-y-[7.5px] rotate-45" : "w-7"
              }`}
            />
            <span
              className={`block h-[1.5px] bg-paper transition-all duration-300 ${
                open ? "opacity-0 w-6" : "w-5 opacity-100"
              }`}
            />
            <span
              className={`block h-[1.5px] bg-paper transition-all duration-300 origin-center ${
                open ? "w-6 -translate-y-[7.5px] -rotate-45" : "w-7"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#111111] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10">
          <nav className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="group border-b border-[#2A2A2A] py-5"
              >
                <span className="font-display text-[2.75rem] leading-none tracking-wide text-paper group-hover:text-lime transition-colors duration-200">
                  {link.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm tracking-wide text-[#B8B8B3]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${profile.links.email.replace("mailto:", "")}`}
              className="inline-flex text-sm tracking-[0.14em] uppercase text-ink bg-lime px-5 py-3 font-semibold"
            >
              Say hello
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
