"use client";

import { projects } from "@/lib/data";
import Reveal from "./Reveal";

const LAYOUT_SPAN: Record<string, number> = {
  full: 4,
  "three-quarter": 3,
  half: 2,
  quarter: 1,
};

const FOCUS_POSITION: Record<string, string> = {
  hero: "50% 15%",
  dashboard: "50% 25%",
  phone: "50% 50%",
  center: "50% 50%",
  top: "50% 0%",
};

const PRIORITY_GRADIENT: Record<string, string> = {
  flagship: "60%",
  featured: "50%",
  standard: "40%",
  experiment: "33%",
};

const PRIORITY_TITLE: Record<string, string> = {
  flagship: "text-xl md:text-2xl",
  featured: "text-lg md:text-xl",
  standard: "text-base md:text-lg",
  experiment: "text-sm md:text-base",
};

function packSpans(list: { layout: string; thumbnail?: string }[]): number[] {
  const spans = list.map(p => LAYOUT_SPAN[p.layout]);
  const total = spans.reduce((a, b) => a + b, 0);
  const remainder = total % 4;
  if (remainder === 0) return spans;

  const gap = 4 - remainder;
  const result = [...spans];
  let remaining = gap;

  for (let i = result.length - 1; i >= 0 && remaining > 0; i--) {
    if (!list[i].thumbnail) continue;
    const canAdd = Math.min(remaining, 4 - result[i]);
    result[i] += canAdd;
    remaining -= canAdd;
  }

  for (let i = result.length - 1; i >= 0 && remaining > 0; i--) {
    const canAdd = Math.min(remaining, 4 - result[i]);
    result[i] += canAdd;
    remaining -= canAdd;
  }

  return result;
}

export default function Projects() {
  const spans = packSpans(projects);

  return (
    <section id="projects" className="py-24 md:py-32 bg-white scroll-mt-24 projects-section">
      <div className="px-6 md:px-12 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-3">
              Shipped and running
            </h2>
            <p className="text-sm text-muted mb-12 md:mb-16">
              {projects.length} projects
            </p>
          </Reveal>
        </div>
      </div>

      <div className="px-6 md:px-12 lg:px-16">
        <div className="project-tiles gap-px">
          {projects.map((p, i) => (
            <Tile key={p.slug} p={p} span={spans[i]} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Tile({ p, span, index }: { p: typeof projects[number]; span: number; index: number }) {
  const hasImage = !!p.thumbnail;
  const focusPos = FOCUS_POSITION[p.imageFocus] ?? "50% 50%";

  return (
    <a
      href={p.link ?? p.github ?? "#"}
      target={p.link || p.github ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="group relative block overflow-hidden no-underline"
      style={{
        "--span": span,
        "--accent": p.accentColor,
        "--tile-index": index,
      } as React.CSSProperties}
    >
      <div className="w-full h-full">
        {hasImage ? (
          <img
            src={p.thumbnail}
            alt={p.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.03]"
            style={{ objectPosition: focusPos }}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full" style={{ backgroundColor: p.accentColor }} />
        )}
      </div>

      <div
        className="tile-gradient absolute inset-x-0 bottom-0 pointer-events-none z-[1]"
        style={{ height: PRIORITY_GRADIENT[p.priority] }}
      />

      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 lg:p-6 pointer-events-none z-10">
        <h3 className={`${PRIORITY_TITLE[p.priority]} font-bold text-white leading-tight`}>
          {p.name}
        </h3>
        <p className="text-[0.8125rem] text-white/70 leading-relaxed mt-1 max-w-md line-clamp-2">
          {p.punchline}
        </p>
        <span className="tile-link text-xs font-medium pointer-events-auto mt-2 block">
          {p.link ? "View Project →" : p.github ? "Source →" : ""}
        </span>
      </div>
    </a>
  );
}
