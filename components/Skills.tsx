import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="bg-paper text-ink px-6 md:px-10 lg:px-16 py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 scroll-reveal">
            <p className="text-[0.6875rem] tracking-[0.22em] uppercase text-[#666] mb-6 flex items-center gap-4">
              <span className="inline-block h-[1px] w-8 bg-ink shrink-0" />
              Toolkit
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.95] tracking-[-0.01em] uppercase">
              The tools
              <br />
              I reach for
            </h2>
            <p className="mt-8 text-[0.9375rem] leading-[1.8] text-[#444] max-w-sm">
              I pick the right tool for the job and keep the stack lean. Most of my work lives in this mix.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#D4D4CF] border-t border-b border-[#D4D4CF]">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 md:py-8 scroll-reveal"
                >
                  <div className="md:col-span-4">
                    <h3 className="text-[0.9375rem] font-semibold tracking-wide text-ink">
                      {group.category}
                    </h3>
                    {group.note && (
                      <p className="mt-1.5 text-[0.8125rem] text-[#666] leading-relaxed">
                        {group.note}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-8">
                    <div className="flex flex-wrap gap-x-2 gap-y-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="text-[0.875rem] md:text-[0.9375rem] text-[#2C2C2A] leading-none px-3 py-2 bg-[#ECECEA]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
