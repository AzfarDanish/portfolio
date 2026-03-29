"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const roles = [
  "CS Undergraduate",
  "macOS Developer",
  "Full-Stack Engineer",
  "AI Systems Builder",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = roles[roleIndex];

    if (!deleting && charIndex < current.length) {
      const timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 60);
      return () => clearTimeout(timeout);
    }

    if (!deleting && charIndex === current.length) {
      const timeout = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(timeout);
    }

    if (deleting && charIndex > 0) {
      const timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, 35);
      return () => clearTimeout(timeout);
    }

    if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
  }, [charIndex, deleting, roleIndex]);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-14 max-w-5xl mx-auto">
      {/* Index label */}
      <div className="mb-10 opacity-0 animate-fade-up delay-100">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          001 / Portfolio
        </span>
      </div>

      {/* Name */}
      <h1 className="text-[clamp(3rem,10vw,7rem)] font-sans font-light leading-none tracking-tight text-ink mb-4 opacity-0 animate-fade-up delay-200">
        {profile.name}
        <span className="text-accent">.</span>
      </h1>

      {/* Typewriter role */}
      <div className="font-mono text-lg md:text-2xl text-muted mb-8 h-8 opacity-0 animate-fade-up delay-300">
        <span>{displayed}</span>
        <span className="inline-block w-0.5 h-5 bg-accent ml-0.5 animate-blink align-middle" />
      </div>

      {/* Bio */}
      <p className="max-w-xl text-base md:text-lg text-muted leading-relaxed font-sans font-light mb-10 opacity-0 animate-fade-up delay-400">
        {profile.tagline} Based in{" "}
        <span className="text-ink font-medium">{profile.location}</span>.
      </p>

      {/* CTA row */}
      <div className="flex flex-wrap items-center gap-4 opacity-0 animate-fade-up delay-500">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-2.5 font-mono text-xs tracking-wide hover:bg-accent transition-colors duration-200"
        >
          View Projects
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[#e2e2e2] text-ink px-5 py-2.5 font-mono text-xs tracking-wide hover:border-ink transition-colors duration-200"
        >
          GitHub
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M3 9L9 3M9 3H4M9 3v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      {/* Bottom decoration */}
      <div className="mt-20 flex items-center gap-4 opacity-0 animate-fade-up delay-600">
        <div className="h-px flex-1 bg-[#e2e2e2]" />
        <a
          href="#about"
          className="font-mono text-xs text-muted hover:text-accent transition-colors flex items-center gap-1"
        >
          Scroll
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 2v6M2 7l3 3 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
