import { awards } from "@/lib/data";

const badgeColors: Record<string, string> = {
  "Gold & Silver Medal": "text-amber-600 bg-amber-50 border-amber-200",
  "Johan (1st Place)": "text-accent bg-blue-50 border-blue-200",
  "Top 5": "text-ink bg-[#efefef] border-[#c0c0c0]",
  Participation: "text-muted bg-[#f0efeb] border-[#e2e2e2]",
};

export default function Awards() {
  return (
    <section id="awards" className="py-28 px-6 max-w-5xl mx-auto">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          $ cat ~/achievements.log
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <div className="font-mono text-xs text-muted mb-6">
        {`> ${awards.length} records found`}
      </div>

      <div className="space-y-0 border-t border-[#e2e2e2]">
        {awards.map((award, i) => (
          <div
            key={i}
            className="grid grid-cols-[auto_1fr_auto] gap-4 py-5 border-b border-[#e2e2e2] group hover:bg-[#f0efeb] transition-colors px-4 -mx-4 md:px-6 md:-mx-6"
          >
            {/* Date column */}
            <div className="font-mono text-[11px] text-muted pt-0.5 w-16 shrink-0">
              {award.year}
            </div>

            {/* Title and event */}
            <div className="min-w-0">
              <p className="font-mono text-sm text-ink leading-snug mb-1 truncate">
                {award.title}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {award.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[9px] text-muted bg-[#efefef] px-1.5 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Result badge */}
            <div className="flex items-start justify-end">
              <span
                className={`font-mono text-[10px] font-medium px-2 py-0.5 border whitespace-nowrap ${
                  badgeColors[award.result] ?? "text-muted bg-[#f0efeb] border-[#e2e2e2]"
                }`}
              >
                [{award.result.toUpperCase()}]
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
