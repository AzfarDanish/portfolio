import { awards } from "@/lib/data";
import Reveal from "./Reveal";

export default function Awards() {
  return (
    <section id="awards" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-[#f8fafc] scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="text-sm text-blue font-bold mb-4 tracking-wide">Competition results</p>
          <div className="divide-y divide-[#e2e2e2]">
            {awards.map((award, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8 py-5">
                <span className="text-sm font-bold text-blue w-12 shrink-0">{award.year}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-ink">{award.title}</p>
                  <p className="text-xs text-muted mt-0.5">{award.event}</p>
                </div>
                <span className="text-xs font-bold text-ink bg-white border border-[#e2e2e2] px-3 py-1 shrink-0 self-start md:self-center">
                  {award.result}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
