import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 max-w-5xl mx-auto">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          003 / Skills
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <h2 className="text-4xl md:text-5xl font-sans font-light leading-tight text-ink mb-14">
        What I work with<span className="text-accent">.</span>
      </h2>

      <div className="space-y-0">
        {skills.map((group, i) => (
          <div
            key={group.category}
            className={`grid grid-cols-[160px_1fr] md:grid-cols-[220px_1fr] gap-8 py-6 border-t border-[#e2e2e2] ${
              i === skills.length - 1 ? "border-b" : ""
            }`}
          >
            {/* Category label */}
            <div className="font-mono text-xs text-muted tracking-wide pt-0.5">
              {group.category}
            </div>

            {/* Items */}
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs text-ink bg-[#efefef] px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors duration-150 cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
