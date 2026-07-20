import { awards } from "@/lib/data";

export default function Awards() {
  return (
    <section id="awards" className="py-20 md:py-28 px-6 max-w-5xl mx-auto">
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
            className="flex flex-col md:grid md:grid-cols-[auto_1fr_auto] gap-1 md:gap-4 py-5 border-b border-[#e2e2e2] group hover:bg-[#f0efeb] transition-colors px-4 -mx-4 md:px-6 md:-mx-6"
          >
            {/* Date column */}
            <div className="font-mono text-[0.6875rem] text-muted md:pt-0.5 md:w-16 shrink-0">
              {award.year}
            </div>

            {/* Title and event */}
            <div className="min-w-0">
              <p className="font-mono text-sm text-ink leading-snug mb-1">
                {award.title}
              </p>
              <p className="font-mono text-[0.6875rem] text-muted">
                {award.event}
              </p>
            </div>

            {/* Result */}
            <div className="font-mono text-[0.6875rem] text-muted flex items-start md:justify-end">
              {award.result}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
