import { awards } from "@/lib/data";

const medalColor: Record<string, string> = {
  "Gold & Silver Medal": "text-amber-500",
  "Johan (1st Place)": "text-accent",
  "Top 5": "text-ink",
  Participation: "text-muted",
};

export default function Awards() {
  return (
    <section id="awards" className="py-28 px-6 max-w-5xl mx-auto">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          005 / Awards
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <h2 className="text-4xl md:text-5xl font-sans font-light leading-tight text-ink mb-14">
        Recognition<span className="text-accent">.</span>
      </h2>

      <div className="space-y-0">
        {awards.map((award, i) => (
          <div
            key={i}
            className={`grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 py-7 border-t border-[#e2e2e2] group hover:bg-[#f0efeb] transition-colors px-2 -mx-2 ${
              i === awards.length - 1 ? "border-b" : ""
            }`}
          >
            {/* Left */}
            <div>
              <div className="flex items-start gap-3 mb-2">
                <span className="font-mono text-xs text-muted mt-0.5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-sans text-ink font-light text-base leading-snug mb-1">
                    {award.title}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    {award.event} &nbsp;·&nbsp; {award.year}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 ml-7 mt-3">
                {award.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] text-muted bg-[#efefef] px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: result badge */}
            <div className="flex items-center md:justify-end ml-7 md:ml-0">
              <span
                className={`font-mono text-xs font-medium tracking-wide ${
                  medalColor[award.result] ?? "text-muted"
                }`}
              >
                {award.result}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
