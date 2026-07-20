"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Work", href: "#work" },
  { label: "Awards", href: "#awards" },
  { label: "Workshops", href: "#workshops" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#f7f6f2]/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* First row: terminal bar */}
        <div className="flex items-center gap-3 h-10 border-b border-[#e2e2e2] text-mono text-xs">
          <a
            href="#"
            className="font-mono text-sm font-medium tracking-tight text-ink hover:text-accent transition-colors shrink-0"
          >
            azfar<span className="text-accent animate-blink">_</span>
          </a>
          <span className="font-mono text-[0.625rem] text-muted hidden sm:inline">
            ~/portfolio
          </span>
          <span className="font-mono text-[0.625rem] text-muted hidden sm:inline">
            main
          </span>
          <span className="font-mono text-[0.625rem] text-muted ml-auto hidden sm:inline">
            $
          </span>
          <span className="w-2 h-4 bg-accent/70 animate-blink hidden sm:inline-block" />
        </div>

        {/* Second row: slash-path navigation */}
        <nav className="h-10 flex items-center gap-5 overflow-x-auto no-scrollbar">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-mono text-xs tracking-wide whitespace-nowrap transition-colors ${
                  active === id
                    ? "text-accent"
                    : "text-muted hover:text-ink"
                }`}
              >
                /{link.label.toLowerCase()}
              </a>
            );
          })}
          <span className="font-mono text-[0.625rem] text-muted ml-auto hidden md:inline">
            ← scroll navigation
          </span>
        </nav>

        {/* Bottom hairline border when scrolled */}
        <div className={`h-px bg-[#e2e2e2] transition-opacity ${scrolled ? "opacity-100" : "opacity-0"}`} />
      </div>
    </header>
  );
}
