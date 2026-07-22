"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import Reveal from "./Reveal";
import ImageViewer from "./ImageViewer";
import ProjectMockup from "./ProjectMockup";

const MOCKUP_COLORS = [
  { bg: "#dbeafe", accent: "#2563eb" },
  { bg: "#d1fae5", accent: "#059669" },
  { bg: "#fef3c7", accent: "#d97706" },
  { bg: "#e0e7ff", accent: "#4f46e5" },
  { bg: "#fce7f3", accent: "#db2777" },
  { bg: "#ccfbf1", accent: "#0d9488" },
  { bg: "#ede9fe", accent: "#7c3aed" },
  { bg: "#ffe4e6", accent: "#e11d48" },
  { bg: "#e0f2fe", accent: "#0284c7" },
];

function generatePlaceholderSVG(name: string, stack: string[], i: number, featured: boolean) {
  const palette = MOCKUP_COLORS[i % MOCKUP_COLORS.length];
  const h = featured ? 360 : 240;
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="${h}" viewBox="0 0 800 ${h}">
      <rect width="800" height="${h}" fill="${palette.bg}"/>
      <rect x="16" y="12" width="10" height="10" rx="5" fill="#f8717144"/>
      <rect x="32" y="12" width="10" height="10" rx="5" fill="#fbbf2444"/>
      <rect x="48" y="12" width="10" height="10" rx="5" fill="#34d39944"/>
      <rect x="0" y="0" width="800" height="${h}" fill="url(#g)" opacity="0.15"/>
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="white" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="transparent" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect x="${(800 - 140) / 2}" y="${h / 2 - 40}" width="140" height="28" rx="4" fill="${palette.accent}"/>
      <text x="400" y="${h / 2 - 23}" text-anchor="middle" fill="white" font-family="DM Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="2">${name.toUpperCase()}</text>
      ${stack.slice(0, 3).map((t, si) =>
        `<rect x="${(800 - (stack.slice(0, 3).reduce((a, s) => a + s.length * 7 + 16, -4))) / 2 + stack.slice(0, si).reduce((a, s) => a + s.length * 7 + 16, 0)}" y="${h / 2 + 4}" width="${t.length * 7 + 12}" height="22" rx="3" fill="${palette.accent}22"/>
         <text x="${(800 - (stack.slice(0, 3).reduce((a, s) => a + s.length * 7 + 16, -4))) / 2 + stack.slice(0, si).reduce((a, s) => a + s.length * 7 + 16, 0) + 6}" y="${h / 2 + 19}" fill="${palette.accent}" font-family="DM Sans, sans-serif" font-size="9">${t}</text>`
      ).join("")}
    </svg>`
  )}`;
}

export default function Projects() {
  const [viewer, setViewer] = useState<{ src: string; name: string } | null>(null);
  const productionProjects = projects.filter(p => p.tier === "production");
  const experimentProjects = projects.filter(p => p.tier === "experiment");

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-3">
            Shipped and running
          </h2>
          <p className="text-sm text-muted mb-12 md:mb-16">
            {projects.length} projects. Click any to preview.
          </p>
        </Reveal>

        {/* Production work */}
        <div className="mb-4">
          <span className="text-[0.625rem] text-emerald font-bold tracking-[0.15em] uppercase">Client &amp; Production Work</span>
        </div>
        <div className="project-grid gap-8">
          {productionProjects.map((project, i) => {
            const isFeatured = i === 0 || i === 6;
            return (
              <Reveal key={project.slug} variant="up" delay={i * 30}>
                <article className={`project-item border border-[#e2e2e2] hover:border-emerald/30 transition-colors ${isFeatured ? "project-featured" : ""}`}>
                  <button
                    onClick={() => setViewer({ src: generatePlaceholderSVG(project.name, project.stack, i, isFeatured), name: project.name })}
                    className="w-full block text-left cursor-pointer"
                  >
                    <ProjectMockup name={project.name} stack={project.stack} colorIndex={i} featured={isFeatured} />
                  </button>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="text-lg font-bold text-ink">{project.name}</h3>
                      <span className={`text-[0.625rem] font-bold whitespace-nowrap ${project.status.includes("Active") ? "text-emerald" : "text-muted"}`}>
                        {project.status.includes("Active") ? "● Active" : "○ In Dev"}
                      </span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed mb-2">{project.punchline}</p>
                    <p className="text-xs text-muted/60 mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span key={tech} className="text-[0.625rem] text-muted border border-[#e2e2e2] px-2 py-0.5">{tech}</span>
                      ))}
                      {project.stack.length > 4 && <span className="text-[0.625rem] text-muted">+{project.stack.length - 4}</span>}
                    </div>
                    <div className="flex items-center gap-4">
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-emerald hover:text-ink transition-colors">Live site →</a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-muted hover:text-ink transition-colors">Source →</a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Experiments */}
        {experimentProjects.length > 0 && (
          <div className="mt-16">
            <div className="mb-6">
              <span className="text-[0.625rem] text-muted font-bold tracking-[0.15em] uppercase">Experiments &amp; Side Projects</span>
            </div>
            <div className="project-grid gap-8">
              {experimentProjects.map((project, i) => (
                <Reveal key={project.slug} variant="up" delay={i * 30}>
                  <article className="project-item border border-[#e2e2e2] hover:border-emerald/30 transition-colors opacity-60 hover:opacity-100">
                    <button
                      onClick={() => setViewer({ src: generatePlaceholderSVG(project.name, project.stack, projects.indexOf(project), false), name: project.name })}
                      className="w-full block text-left cursor-pointer"
                    >
                      <ProjectMockup name={project.name} stack={project.stack} colorIndex={projects.indexOf(project)} featured={false} />
                    </button>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-ink mb-3">{project.name}</h3>
                      <p className="text-sm text-muted leading-relaxed mb-2">{project.punchline}</p>
                      <p className="text-xs text-muted/60 mb-4 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span key={tech} className="text-[0.625rem] text-muted border border-[#e2e2e2] px-2 py-0.5">{tech}</span>
                        ))}
                        {project.stack.length > 4 && <span className="text-[0.625rem] text-muted">+{project.stack.length - 4}</span>}
                      </div>
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-muted hover:text-ink transition-colors">Source →</a>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {viewer && (
        <ImageViewer src={viewer.src} alt={viewer.name} onClose={() => setViewer(null)} />
      )}
    </section>
  );
}
