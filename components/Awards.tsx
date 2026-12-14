"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { awards, workshops } from "@/lib/data";

export default function Awards() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  const workshop = workshops[0];

  return (
    <section id="awards" className="bg-ink text-paper px-6 md:px-10 lg:px-16 py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-end mb-12 md:mb-16">
          <div className="md:col-span-7 scroll-reveal">
            <p className="text-[0.6875rem] tracking-[0.22em] uppercase text-[#A0A0A0] mb-6 flex items-center gap-4">
              <span className="inline-block h-[1px] w-8 bg-lime shrink-0" />
              Recognition
            </p>
            <h2 className="font-display text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.9] tracking-[-0.01em] uppercase">
              Awards &amp;
              <br />
              <span className="text-lime">milestones</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:text-right scroll-reveal">
            <p className="text-[0.9375rem] leading-[1.75] text-[#B8B8B3] max-w-sm md:ml-auto">
              A few moments where the work got noticed.
            </p>
          </div>
        </div>

        {/* Awards list */}
        <div className="border-t border-[#2A2A2A]">
          {awards.map((award, i) => (
            <div
              key={`${award.title}-${i}`}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-7 md:py-8 border-b border-[#2A2A2A] items-start scroll-reveal"
            >
              <div className="md:col-span-2">
                <span className="font-display text-[2rem] md:text-[2.5rem] leading-none text-[#F5F5F3]">
                  {award.year}
                </span>
              </div>
              <div className="md:col-span-6">
                <h3 className="text-[1rem] md:text-[1.125rem] font-semibold leading-[1.4] text-paper max-w-xl">
                  {award.title}
                </h3>
                <p className="mt-2 text-[0.8125rem] leading-[1.7] text-[#8A8A86]">
                  {award.event}
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <span className="inline-block text-[0.6875rem] tracking-[0.16em] uppercase text-lime border border-[#3A3A2A] px-4 py-2">
                  {award.result}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Workshop feature */}
        {workshop && (
          <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-5 scroll-reveal">
              <p className="text-[0.6875rem] tracking-[0.22em] uppercase text-[#A0A0A0] mb-6 flex items-center gap-4">
                <span className="inline-block h-[1px] w-8 bg-lime shrink-0" />
                Workshop
              </p>
              <h3 className="font-display text-[clamp(2rem,4.5vw,3.8rem)] leading-[0.95] tracking-[-0.01em] uppercase">
                {workshop.title}
              </h3>
              <p className="mt-6 text-[0.9375rem] leading-[1.8] text-[#B8B8B3] max-w-md">
                {workshop.description}
              </p>
              <p className="mt-6 text-[0.6875rem] tracking-[0.18em] uppercase text-[#888]">
                {workshop.date}
              </p>
            </div>

            {workshop.poster && (
              <div className="lg:col-span-6 lg:col-start-7 scroll-clip">
                <button
                  type="button"
                  onClick={() => setLightbox(workshop.poster!)}
                  className="group relative block w-full max-w-[520px] lg:ml-auto overflow-hidden bg-[#1a1a1a] cursor-zoom-in"
                  aria-label="Open workshop poster"
                >
                  <Image
                    src={workshop.poster}
                    alt={`${workshop.title} poster`}
                    width={1080}
                    height={1350}
                    className="w-full h-auto transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-4 bg-gradient-to-t from-black/60 to-transparent">
                    <span className="text-[0.6875rem] tracking-[0.16em] uppercase text-white/80">
                      View poster
                    </span>
                    <span className="inline-block h-[1px] w-8 bg-lime transition-all duration-300 group-hover:w-12" />
                  </div>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[80] bg-black/92 flex items-center justify-center p-4 md:p-8 cursor-zoom-out"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Poster preview"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 md:top-8 md:right-8 text-[0.6875rem] tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors"
          >
            Close
          </button>
          <div
            className="relative w-full max-w-3xl h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox}
              alt="Workshop poster"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 900px"
            />
          </div>
        </div>
      )}
    </section>
  );
}
