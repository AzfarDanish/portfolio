"use client";

import { useState, useEffect } from "react";
import { workshops, profile } from "@/lib/data";
import Image from "next/image";

export default function Workshops() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    if (lightbox) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);
  const waNumber = profile.links.whatsapp;
  const waLink = `https://wa.me/${waNumber.startsWith("0") ? "60" + waNumber.slice(1) : waNumber}`;

  return (
    <section id="workshops" className="py-20 md:py-28 px-6 max-w-5xl mx-auto overflow-x-hidden">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          $ cat ~/workshops.log
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <div className="font-mono text-xs text-muted mb-6">
        {`> ${workshops.length} workshop${workshops.length !== 1 ? "s" : ""} found`}
      </div>

      <div className="space-y-0 border-t border-[#e2e2e2]">
        {workshops.map((session, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row gap-4 md:gap-8 py-6 border-b border-[#e2e2e2] group hover:bg-[#f0efeb] transition-colors md:px-6 md:-mx-6"
          >
            {/* Poster */}
            <div className="relative left-1/2 -ml-[50vw] w-screen md:static md:ml-0 md:w-auto md:min-w-72 md:shrink-0 flex justify-center md:justify-start md:self-start">
              {session.poster && (
                <button
                  onClick={() => setLightbox(session.poster!)}
                  className="group/poster relative overflow-hidden border border-[#e2e2e2] hover:border-accent transition-colors"
                >
                  <Image
                    src={session.poster}
                    alt={`${session.title} poster`}
                    width={800}
                    height={1000}
                    className="block w-full h-auto"
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                  <div className="absolute inset-0 group-hover/poster:bg-black/10 transition-colors flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover/poster:opacity-100 transition-opacity text-white drop-shadow-sm">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </button>
              )}
            </div>

            {/* Text content */}
            <div className="flex-1 flex flex-col justify-center md:justify-center min-w-0">
              <div className="font-mono text-[0.6875rem] text-muted mb-3">
                {session.date}
              </div>
              <p className="font-mono text-sm text-ink leading-snug mb-2">
                {session.title}
              </p>
              {session.description && (
                <p className="font-mono text-[0.6875rem] text-muted leading-relaxed mb-4">
                  {session.description}
                </p>
              )}
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-accent hover:text-accent/80 transition-colors"
              >
                [Invite Me →]
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Invite CTA at bottom */}
      <div className="mt-14 text-center">
        <p className="font-mono text-sm text-muted mb-6">
          $ echo &quot;Want me to speak at your event?&quot;
        </p>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 font-mono text-xs tracking-wide hover:bg-accent transition-colors duration-200"
        >
          $ mail --invite --to {waNumber}
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <div className="relative w-full h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={lightbox}
              alt="Poster full view"
              fill
              className="object-contain"
            />
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-2 right-2 font-mono text-xs text-white/70 hover:text-white transition-colors bg-black/30 px-2 py-1"
            >
              [ESC] close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
