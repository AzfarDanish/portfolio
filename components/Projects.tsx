"use client";

import { projects } from "@/lib/data";

const LAYOUT_TO_SPAN: Record<string, string> = {
  full: "tile-12",
  "three-quarter": "tile-8",
  half: "tile-6",
  quarter: "tile-4",
};

const FOCUS_POSITION: Record<string, string> = {
  hero: "50% 18%",
  dashboard: "50% 20%",
  phone: "50% 50%",
  center: "50% 50%",
  top: "50% 0%",
};

const NAME_SIZE: Record<string, string> = {
  flagship: "text-[2rem] md:text-[3rem] lg:text-[3.5rem]",
  featured: "text-[1.75rem] md:text-[2.5rem]",
  standard: "text-[1.4rem] md:text-[1.85rem]",
  experiment: "text-[1.25rem] md:text-[1.6rem]",
};

function getSpanClass(layout: string, index: number): string {
  // Make the layout feel intentional across the 12-col grid.
  const p = projects[index];
  if (p.slug === "stemsync") return "tile-7";
  if (p.slug === "ilmie") return "tile-5";
  if (p.slug === "notakpmb") return "tile-4";
  if (p.slug === "sari") return "tile-4";
  if (p.slug === "jumpa") return "tile-4";
  return LAYOUT_TO_SPAN[layout] || "tile-6";
}

export default function Projects() {
  return (
    <section id="work" className="bg-ink text-paper px-6 md:px-10 lg:px-16 py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-end mb-12 md:mb-16">
          <div className="md:col-span-8 scroll-reveal">
            <p className="text-[0.6875rem] tracking-[0.22em] uppercase text-[#A0A0A0] mb-6 flex items-center gap-4">
              <span className="inline-block h-[1px] w-8 bg-lime shrink-0" />
              Selected projects
            </p>
            <h2 className="font-display text-[clamp(3.2rem,10vw,9rem)] leading-[0.88] tracking-[-0.01em] uppercase">
              The work
            </h2>
          </div>
          <div className="md:col-span-4 md:text-right scroll-reveal">
            <p className="text-[0.9375rem] leading-[1.75] text-[#B8B8B3] max-w-sm md:ml-auto">
              A collection of things I&apos;ve designed, built, and shipped across web, mobile, and desktop.
            </p>
            <p className="mt-5 text-[0.6875rem] tracking-[0.2em] uppercase text-[#777]">
              {projects.length} projects so far
            </p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="mx-auto max-w-[1600px] scroll-clip">
        <div className="project-grid">
          {projects.map((p, i) => {
            const spanClass = getSpanClass(p.layout, i);
            const href = p.link || p.github;
            const hasImage = !!p.thumbnail;
            const focusPos = FOCUS_POSITION[p.imageFocus] ?? "50% 50%";
            const nameSize = NAME_SIZE[p.priority] ?? "text-[1.5rem] md:text-[2rem]";
            const ctaLabel = p.link ? "Visit site" : p.github ? "View source" : null;

            const inner = (
              <>
                {hasImage ? (
                  <img
                    src={p.thumbnail}
                    alt={`${p.name} project screenshot`}
                    className="tile-image"
                    style={{ objectPosition: focusPos }}
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="tile-fallback"
                    style={{ backgroundColor: p.accentColor }}
                  >
                    <div className="tile-fallback-pattern" />
                    <div className="tile-fallback-mark">
                      {p.name.slice(0, 2).toUpperCase()}
                    </div>
                  </div>
                )}

                <div className="tile-overlay" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />


                <div className="tile-content">
                  <div className="tile-meta">
                    <span className="tile-meta-line" />
                    <span>{p.year}</span>
                    <span className="text-white/30">/</span>
                    <span>{p.stack[0]}</span>
                  </div>
                  <h3 className={`tile-name font-display uppercase ${nameSize}`}>
                    {p.name}
                  </h3>
                  <p className="tile-punchline">{p.punchline}</p>
                  {ctaLabel && (
                    <span className="tile-cta">
                      <span className="tile-cta-line" />
                      {ctaLabel}
                    </span>
                  )}
                </div>
              </>
            );

            const className = `project-tile group ${spanClass}`;

            if (href) {
              return (
                <a
                  key={p.slug}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                  aria-label={`Open ${p.name}`}
                >
                  {inner}
                </a>
              );
            }

            return (
              <div key={p.slug} className={className}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
