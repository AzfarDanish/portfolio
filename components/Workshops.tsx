"use client";

import { useState, useEffect } from "react";
import { workshops, profile } from "@/lib/data";
import Image from "next/image";
import Reveal from "./Reveal";

export default function Workshops() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  useEffect(() => { document.body.style.overflow = lightbox ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [lightbox]);
  const waLink = `https://wa.me/${profile.links.whatsapp.startsWith("0") ? "60" + profile.links.whatsapp.slice(1) : profile.links.whatsapp}`;

  return (
    <section id="workshops" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            I also teach.
          </h2>
          <p className="text-sm text-muted mb-14 max-w-lg">
            Workshops and talks I&apos;ve given. Want me at your next event? Send me a message.
          </p>
        </Reveal>

        <Reveal variant="stagger">
          {workshops.length === 0 ? (
            <div className="border border-[#e2e2e2] p-8 text-center">
              <p className="text-sm text-muted">No workshops listed yet. Want me to speak at your event?</p>
            </div>
          ) : (
            <div className="space-y-6">
              {workshops.map((session, i) => (
                <div key={i} className="flex flex-col md:flex-row gap-6">
                  {session.poster && (
                    <button onClick={() => setLightbox(session.poster!)} className="w-full md:w-72 shrink-0 overflow-hidden border border-[#e2e2e2] hover:border-coral transition-colors">
                      <Image src={session.poster} alt={session.title} width={800} height={1000} className="w-full h-auto" />
                    </button>
                  )}
                  <div className="flex-1 flex flex-col justify-center">
                    <p className="text-xs text-muted mb-2">{session.date}</p>
                    <h3 className="text-lg font-bold text-ink mb-2">{session.title}</h3>
                    <p className="text-sm text-muted leading-relaxed mb-4">{session.description}</p>
                    <a href={waLink} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-coral hover:text-ink underline underline-offset-2">
                      Invite me for your event
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal>
          <div className="mt-14">
            <p className="text-sm text-muted">
              Have an event coming up?{" "}
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="text-coral font-bold hover:text-navy transition-colors underline underline-offset-2">
                WhatsApp me
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
      {lightbox && (
        <div className="fixed inset-0 z-50 frost flex items-center justify-center p-4 cursor-pointer" onClick={() => setLightbox(null)}>
          <div className="relative w-full h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <Image src={lightbox} alt="Poster" fill className="object-contain" />
            <button onClick={() => setLightbox(null)} className="absolute top-2 right-2 text-xs text-white/70 hover:text-white bg-black/30 px-2 py-1">[ESC] close</button>
          </div>
        </div>
      )}
    </section>
  );
}
