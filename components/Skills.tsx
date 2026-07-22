import { skills } from "@/lib/data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-slate text-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4 max-w-2xl">
            What I use to build your project.
          </h2>
          <p className="text-sm text-white/60 mb-12 md:mb-16 max-w-lg">
            Modern tools, no bloat. If your stack isn&apos;t here, just ask — 
            I pick up new tools fast.
          </p>
        </Reveal>

        <Reveal variant="stagger">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
            {skills.map((group) => (
              <div key={group.category} className="bg-slate p-6 md:p-8">
                <p className="text-[0.625rem] text-amber font-bold tracking-[0.15em] uppercase mb-1">{group.category}</p>
                {group.note && <p className="text-[0.625rem] text-white/40 mb-4">{group.note}</p>}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="text-xs text-white border border-white/20 px-3 py-1.5 hover:bg-white hover:text-slate transition-colors cursor-default">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10">
            <p className="text-sm text-white/60">
              Not seeing what you need?{" "}
              <a href="#contact" className="text-amber hover:text-white transition-colors font-medium underline underline-offset-2">
                Ask me about your stack
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
