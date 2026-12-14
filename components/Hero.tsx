import Image from "next/image";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] bg-ink text-paper overflow-hidden flex flex-col"
    >
      {/* Top spacer for fixed header */}
      <div className="h-[72px] shrink-0" />

      <div className="flex-1 flex flex-col justify-end px-6 md:px-10 lg:px-16 pb-8 md:pb-10 pt-6 md:pt-10">
        <div className="mx-auto w-full max-w-[1600px]">
          {/* Role line above name */}
          <div className="hero-meta mb-5 md:mb-7 flex items-center gap-4">
            <span className="inline-block h-[1px] w-8 bg-lime shrink-0" />
            <p className="text-[0.6875rem] md:text-xs tracking-[0.22em] uppercase text-[#B8B8B3]">
              Software Builder
              <span className="mx-3 text-[#555]">/</span>
              Malaysia
            </p>
          </div>

          {/* The name */}
          <div className="relative">
            <h1 className="font-display uppercase leading-[0.86] tracking-[-0.01em] text-[clamp(4.2rem,15.5vw,16rem)]">
              <span className="block overflow-hidden">
                <span className="hero-line hero-line-delay-1">Azfar</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line hero-line-delay-2 text-lime">Danish</span>
              </span>
            </h1>
          </div>

          {/* Bottom row */}
          <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-end">
            <div className="md:col-span-5 lg:col-span-4 hero-meta hero-meta-delay">
              <p className="text-[0.9375rem] md:text-base leading-[1.75] text-[#CFCFC9] max-w-sm">
                {profile.tagline}
              </p>
              <div className="mt-8 flex items-center gap-6">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-3 text-[0.6875rem] tracking-[0.2em] uppercase text-paper"
                >
                  <span className="inline-block h-[1px] w-8 bg-[#888] transition-all duration-300 group-hover:w-12 group-hover:bg-lime" />
                  <span className="group-hover:text-lime transition-colors duration-300">
                    See the work
                  </span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3 lg:col-span-3 md:col-start-7 lg:col-start-8 hero-meta hero-meta-delay-2">
              <div className="flex items-end gap-6 md:gap-8">
                <div className="hidden md:block">
                  <p className="text-[0.6875rem] tracking-[0.18em] uppercase text-[#777] mb-2">
                    Based in
                  </p>
                  <p className="text-sm text-[#D5D5CF]">Penang, Malaysia</p>
                </div>
                <div className="hidden md:block">
                  <p className="text-[0.6875rem] tracking-[0.18em] uppercase text-[#777] mb-2">
                    Focus
                  </p>
                  <p className="text-sm text-[#D5D5CF]">Web / Mobile / Desktop</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 lg:col-span-2 md:col-start-10 lg:col-start-11 hero-meta hero-meta-delay-2">
              <div className="relative w-full aspect-[4/5] max-w-[260px] md:max-w-none ml-auto overflow-hidden bg-[#1a1a1a]">
                <Image
                  src="/hero_image.png"
                  alt="Portrait of Azfar Danish"
                  fill
                  sizes="(max-width: 768px) 260px, 20vw"
                  className="hero-photo object-cover object-top grayscale contrast-[1.05]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-6 md:px-10 lg:px-16 pb-6 md:pb-8">
        <div className="mx-auto w-full max-w-[1600px] flex items-end justify-between gap-4 border-t border-[#2A2A2A] pt-5">
          <p className="text-[0.625rem] tracking-[0.2em] uppercase text-[#777]">
            Portfolio / 2026
          </p>
          <div className="flex items-center gap-3 text-[#777]">
            <span className="text-[0.625rem] tracking-[0.2em] uppercase">Scroll</span>
            <span className="scroll-cue-line inline-block w-[1px] h-8 bg-[#555] origin-top" />
          </div>
        </div>
      </div>
    </section>
  );
}
