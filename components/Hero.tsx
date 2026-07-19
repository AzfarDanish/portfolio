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
  const [step, setStep] = useState(0);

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

  useEffect(() => {
    const timer = setTimeout(() => setStep(1), 400);
    const timer2 = setTimeout(() => setStep(2), 1200);
    const timer3 = setTimeout(() => setStep(3), 2200);
    const timer4 = setTimeout(() => setStep(4), 3400);
    const timer5 = setTimeout(() => setStep(5), 4800);
    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-24 max-w-5xl mx-auto">
      {/* Terminal session lines */}
      <div className="space-y-2 mb-10">
        {/* Line 1: index */}
        <div className={`font-mono text-xs text-muted ${step >= 1 ? "animate-slide-up" : "opacity-0"}`}>
          <span className="text-muted/50">001 / Portfolio</span>
        </div>

        {/* Line 2: whoami */}
        <div className={`font-mono text-sm md:text-base ${step >= 1 ? "animate-slide-up delay-100" : "opacity-0"}`}>
          <span className="text-muted">$ </span>
          <span className="text-ink">whoami</span>
        </div>
        <div className={`font-mono text-3xl md:text-5xl font-medium ${step >= 2 ? "animate-slide-up delay-100" : "opacity-0"}`}>
          <span className="text-muted">&gt; </span>
          <span className="text-ink">{profile.name}</span>
          <span className="text-accent">.</span>
        </div>
        <div className={`font-mono text-xs md:text-sm text-muted ${step >= 2 ? "animate-slide-up delay-200" : "opacity-0"}`}>
          <span className="text-muted">&gt; </span>
          <span>CS Undergraduate &amp; Builder</span>
        </div>

        {/* Line 3: cat tagline */}
        <div className={`pt-4 font-mono text-sm md:text-base ${step >= 3 ? "animate-slide-up" : "opacity-0"}`}>
          <span className="text-muted">$ </span>
          <span className="text-ink">cat ~/tagline</span>
        </div>
        <p className={`font-mono text-sm md:text-base text-muted leading-relaxed max-w-xl ${step >= 4 ? "animate-slide-up delay-100" : "opacity-0"}`}>
          <span className="text-muted">&gt; </span>
          {profile.tagline} Based in{" "}
          <span className="text-ink font-medium">{profile.location}</span>.
        </p>

        {/* Line 4: typewriter */}
        <div className={`pt-4 font-mono text-sm md:text-base ${step >= 4 ? "animate-slide-up delay-200" : "opacity-0"}`}>
          <span className="text-muted">$ </span>
          <span className="text-ink">./typewriter --next-role</span>
        </div>
        <div className={`font-mono text-lg md:text-2xl h-8 ${step >= 5 ? "animate-slide-up delay-200" : "opacity-0"}`}>
          <span className="text-muted">&gt; </span>
          <span className="text-ink">{displayed}</span>
          <span className="inline-block w-0.5 h-5 bg-accent animate-blink ml-0.5 align-middle" />
        </div>
      </div>

      {/* CTA row */}
      <div className={`flex flex-col md:flex-row md:items-center gap-3 md:gap-4 ${step >= 5 ? "animate-slide-up delay-300" : "opacity-0"}`}>
        <div className="font-mono text-xs text-muted md:mr-2">$ ./portfolio --help</div>
        <a
          href={`https://wa.me/${profile.links.whatsapp.startsWith("0") ? "60" + profile.links.whatsapp.slice(1) : profile.links.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-ink text-paper px-5 py-2.5 font-mono text-xs tracking-wide hover:bg-accent transition-colors duration-200"
        >
          --invite-workshop
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 border border-[#e2e2e2] text-ink px-5 py-2.5 font-mono text-xs tracking-wide hover:border-ink transition-colors duration-200"
        >
          --github-profile
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M3 9L9 3M9 3H4M9 3v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      {/* Scroll decoration */}
      <div className={`mt-20 flex items-center gap-4 ${step >= 5 ? "animate-slide-up delay-500" : "opacity-0"}`}>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
        <a
          href="#about"
          className="font-mono text-xs text-muted hover:text-accent transition-colors flex items-center gap-1"
        >
          $ ./scroll --down
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 2v6M2 7l3 3 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <span className="font-mono text-[0.625rem] text-muted/50">TERMINAL v1.0</span>
      </div>
    </section>
  );
}
