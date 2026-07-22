import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 px-6 md:px-12 lg:px-16 w-full">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          $ ls -la ~/shipped/
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <div className="font-mono text-xs text-muted mb-6">
        {`> ${projects.length} items`}
      </div>

      <div className="space-y-0">
        {/* Header row */}
        <div className="hidden md:flex items-center gap-4 px-8 py-3 border-t border-b border-[#e2e2e2] font-mono text-[0.625rem] text-muted tracking-wider uppercase">
          <span className="w-20">Permissions</span>
          <span className="w-10">Year</span>
          <span className="flex-1">Name</span>
          <span className="w-20">Version</span>
          <span className="w-24 text-right">Status</span>
        </div>

        {projects.map((project, i) => (
          <article
            key={project.slug}
            className="group border-b border-[#e2e2e2] hover:bg-[#f0efeb] transition-colors px-4 md:px-8 py-5"
          >
            {/* Desktop: ls -la row */}
            <div className="hidden md:flex items-center gap-4">
              <span className="w-20 font-mono text-[0.6875rem] text-muted">
                drwxr-xr-x
              </span>
              <span className="w-10 font-mono text-[0.6875rem] text-muted">
                {project.year}
              </span>
              <div className="flex-1 flex items-center gap-3">
                <span className="font-mono text-sm text-ink group-hover:text-accent transition-colors">
                  {project.slug}/
                </span>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-accent transition-colors"
                    aria-label={`Visit ${project.name}`}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M3 9L9 3M9 3H4M9 3v5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                )}
              </div>
              <span className="w-20 font-mono text-[0.6875rem] text-muted">
                {project.year === "2026" ? "v1.0.0" : "v0.1.0"}
              </span>
              <span className={`w-24 text-right font-mono text-[0.6875rem] ${
                project.status.includes("Active") ? "text-green-700" :
                project.status === "Hackathon Project" ? "text-amber-600" :
                "text-muted"
              }`}>
                [{project.status.includes("Active") ? "ACTIVE" :
                  project.status === "In Development" ? "DEV" :
                  project.status === "Hackathon Project" ? "HACK" :
                  "IDLE"}]
              </span>
            </div>

            {/* Mobile: compact layout */}
            <div className="md:hidden">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm text-ink font-medium group-hover:text-accent transition-colors">
                      {project.name}
                    </span>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent" aria-label={`Visit ${project.name}`}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M3 9L9 3M9 3H4M9 3v5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    )}
                  </div>
                  <span className="font-mono text-[0.625rem] text-muted">{project.year} · {project.status}</span>
                </div>
              </div>
            </div>

            {/* Description and stack (both mobile and desktop) */}
            <div className="mt-2 md:mt-3 md:ml-[296px]">
              <p className="font-mono text-xs text-muted leading-relaxed mb-3">
                <span className="text-muted/50">$ cat {project.slug}/README.md</span>
              </p>
              <p className="font-sans text-muted font-light leading-relaxed mb-3 text-sm">
                {project.longDescription}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[0.625rem] text-muted border border-[#e2e2e2] px-2 py-0.5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
