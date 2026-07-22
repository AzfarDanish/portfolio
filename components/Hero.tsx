"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { profile } from "@/lib/data";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Work", href: "#work" },
  { label: "Awards", href: "#awards" },
  { label: "Workshops", href: "#workshops" },
];

export default function Hero() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [...navLinks.map((l) => l.href.replace("#", "")), "contact"];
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
    <section className="relative min-h-screen flex flex-col bg-paper overflow-hidden">
      <header className="relative z-10 pt-6 md:pt-12 lg:pt-16 px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between">
          <a href="#" className="font-mono text-sm font-medium tracking-tight text-ink transition-colors shrink-0">
            AZFAR DANISH
          </a>
          <nav className="md:hidden flex items-center gap-4 overflow-x-auto no-scrollbar ml-6">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-mono text-xs tracking-wide whitespace-nowrap text-muted hover:text-ink transition-colors"
                >
                  {link.label.toUpperCase()}
                </a>
              );
            })}
          </nav>
          <div className="hidden md:block w-[45vw] lg:w-[50vw] shrink-0">
            <nav className="flex justify-between">
              {navLinks.map((link) => {
                const id = link.href.replace("#", "");
                return (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-mono text-xs tracking-wide whitespace-nowrap text-muted hover:text-ink transition-colors"
                >
                  {link.label.toUpperCase()}
                </a>
              );
            })}
            </nav>
            </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row px-6 md:px-12 lg:px-16 pb-6 md:pb-12 lg:pb-16">
        <div className="flex flex-col flex-1 max-w-lg self-stretch justify-between">
          <div />

          <a
            href="#contact"
            className="font-mono text-xs tracking-wide text-muted transition-colors"
          >
            <span className="border-b border-ink inline-flex items-center gap-2 pb-0.5">
              <svg width="20" height="12" viewBox="0 0 20 12" fill="none" className="text-muted">
                <path d="M0 6h16M12 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              CONTACT
            </span>
          </a>

          <div>
            <p className="font-mono text-sm text-ink mb-2 tracking-wide">
              LOREM IPSUM DOLOR SIT AMET
            </p>
            <p className="font-mono text-xs text-muted leading-relaxed">
              lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. excepteur sint occaecat cupidatat non proident.
            </p>
          </div>
        </div>

        <div className="md:hidden w-full mt-6 relative">
          <Image
            src="/hero_image.png"
            alt={profile.name}
            width={1448}
            height={1086}
            className="w-full h-auto"
            priority
          />
        </div>

        <div className="hidden md:block relative w-[45vw] lg:w-[50vw] shrink-0 md:ml-auto mt-12 lg:mt-16">
          <Image
            src="/hero_image.png"
            alt={profile.name}
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 1024px) 45vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
