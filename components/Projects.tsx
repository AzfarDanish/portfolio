import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 max-w-5xl mx-auto">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          004 / Projects
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <h2 className="text-4xl md:text-5xl font-sans font-light leading-tight text-ink mb-14">
        Things I&apos;ve built<span className="text-accent">.</span>
      </h2>

      <div className="space-y-6">
        {projects.map((project, i) => (
          <article
            key={project.slug}
            className="group border border-[#e2e2e2] hover:border-ink transition-colors duration-200 p-8 md:p-10"
          >
            {/* Top row */}
            <div className="flex items-start justify-between gap-6 mb-6">
              <div className="flex items-start gap-4">
                <span className="font-mono text-xs text-muted mt-1 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl md:text-3xl font-sans font-light text-ink group-hover:text-accent transition-colors mb-1">
                    {project.name}
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {project.year} &nbsp;·&nbsp; {project.status}
                  </span>
                </div>
              </div>

              {/* External link icon */}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-muted hover:text-accent transition-colors mt-1"
                  aria-label={`Visit ${project.name}`}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 12L12 4M12 4H6M12 4v6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              )}
            </div>

            {/* Description */}
            <p className="font-sans text-muted font-light leading-relaxed mb-6 max-w-2xl ml-8">
              {project.longDescription}
            </p>

            {/* Stack */}
            <div className="flex flex-wrap gap-2 ml-8">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs text-muted border border-[#e2e2e2] px-2.5 py-1 group-hover:border-[#c0c0c0] transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
