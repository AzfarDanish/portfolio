import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 px-6 md:px-12 lg:px-16 w-full">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          $ skills --list --all
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <div className="font-mono text-xs text-muted mb-6">
        {`> Showing all categories (${skills.length} total)`}
      </div>

      <div className="space-y-0">
        {skills.map((group, i) => (
          <div
            key={group.category}
            className={`grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-8 py-5 border-t border-[#e2e2e2] ${
              i === skills.length - 1 ? "border-b" : ""
            }`}
          >
            <div className="font-mono text-[0.6875rem] text-muted tracking-wide pt-0.5 mb-2 md:mb-0">
              {group.category}
            </div>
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
