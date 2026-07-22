"use client";

import { projects } from "@/lib/data";
import Reveal from "./Reveal";

const HAS_IMAGE = new Set([
  "image2color", "stemsync", "ilmie",
  "post-drive", "mycampus", "notakpmb",
]);

const COL_SPAN: Record<string, number> = {
  image2color: 3,
  stemsync:    2,
  ilmie:       1,
  peektext:    2,
  "post-drive": 2,
  mycampus:    1,
  notakpmb:    1,
  sari:        2,
  jumpa:       1,
};

const PLACEHOLDER_COLORS: Record<string, string> = {
  peektext: "#7c3aed",
  sari: "#0891b2",
  jumpa: "#d97706",
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-white scroll-mt-24">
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
        <div className="project-tiles bg-[#e2e2e2] gap-px">
          {projects.map((p, i) => (
            <Reveal key={p.slug} variant="up" delay={i * 30}>
              <Tile p={p} i={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tile({ p, i }: { p: typeof projects[number]; i: number }) {
  const span = COL_SPAN[p.slug] ?? 2;
  const hasImg = HAS_IMAGE.has(p.slug);

  return (
    <a
      href={p.link ?? p.github ?? "#"}
      target={p.link || p.github ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="group relative block overflow-hidden no-underline"
      style={{ gridColumn: `span ${span}` }}
    >
      {hasImg ? (
        <img
          src={`/projects/${p.slug}.png`}
          alt={p.name}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.03]"
          loading="lazy"
        />
      ) : (
        <div
          className="w-full h-full"
          style={{ backgroundColor: PLACEHOLDER_COLORS[p.slug] ?? "#4f46e5" }}
        />
      )}

      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 lg:p-6 pointer-events-none">
        <h3 className="text-base md:text-lg font-bold text-white leading-tight">
          {p.name}
        </h3>
        <p className="text-[0.8125rem] text-white/70 leading-relaxed mt-1 max-w-md line-clamp-2">
          {p.punchline}
        </p>
        <div className="mt-2 text-xs font-medium text-white/60 group-hover:text-white transition-colors pointer-events-auto">
          {p.link ? "View Project →" : p.github ? "Source →" : ""}
        </div>
      </div>
    </a>
  );
}
