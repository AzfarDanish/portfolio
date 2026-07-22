import { profile } from "@/lib/data";
import Image from "next/image";
import Reveal from "./Reveal";

const SHOW_PHOTO = true;
const PHOTO_SRC = "/photo.png";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-navy text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          <Reveal variant="left">
            <div>
              {SHOW_PHOTO && (
                <div className="mb-10">
                  <div className="relative w-48 h-60 overflow-hidden">
                    <Image src={PHOTO_SRC} alt="Azfar" fill sizes="192px" className="object-cover object-top" />
                  </div>
                </div>
              )}
              <p className="text-sm text-blue-300 font-bold tracking-widest mb-4 uppercase">
                CS Undergraduate — Malaysia
              </p>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                I don&apos;t wait for permission. I ship.
              </h2>
              <div className="space-y-4">
                <p className="text-sm md:text-base text-white/70 leading-relaxed">
                  I&apos;m a Computer Science undergraduate who builds real software — not just academic prototypes. 
                  My work spans macOS apps in Swift, full-stack web with Next.js, and applied AI for Southeast Asian problems.
                </p>
                <p className="text-sm md:text-base text-white/70 leading-relaxed">
                  You need a website that loads fast and converts visitors into customers. I build exactly that — 
                  no page builders, no bloated templates, no endless revisions.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right">
            <div>
              <div className="mb-8">
                <p className="text-sm font-bold text-white mb-4 tracking-wide">
                  Recent stats
                </p>
                <div className="grid grid-cols-4 gap-px bg-white/10">
                  {[
                    { n: "9", label: "Projects" },
                    { n: "7", label: "Awards" },
                    { n: "2024", label: "First shipped" },
                    { n: "✓", label: "Available now" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-navy p-5 text-center">
                      <p className="text-2xl md:text-3xl font-bold text-blue">{stat.n}</p>
                      <p className="text-[0.625rem] text-white/50 mt-1 tracking-wider uppercase">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-l-2 border-blue pl-5 space-y-5">
                <div>
                  <p className="text-sm font-bold text-white">Full-stack web</p>
                  <p className="text-sm text-white/60">Next.js, TypeScript, Tailwind, Supabase</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Native macOS</p>
                  <p className="text-sm text-white/60">Swift, SwiftUI, AppKit, Vision framework</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">AI integration</p>
                  <p className="text-sm text-white/60">OpenAI, custom pipelines, practical tools</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
