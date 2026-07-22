import { caseStudy } from "@/lib/data";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-blue text-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="text-sm text-white/60 mb-4 font-medium">Case study</p>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-3">
            Real results from a real project
          </h2>
          <p className="text-sm text-white/70 mb-12 md:mb-16 max-w-lg">
            Not a generic testimonial — here&apos;s what happened when a Malaysian business 
            replaced their WordPress site with a Next.js build.
          </p>
        </Reveal>

        <Reveal>
          <div className="bg-white/10 p-8 md:p-10 max-w-3xl">
            <p className="text-lg md:text-xl text-white/85 leading-relaxed mb-6 italic font-light">
              &ldquo;{caseStudy.quote}&rdquo;
            </p>
            <div className="border-t border-white/15 pt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-white">{caseStudy.author}</p>
                <p className="text-xs text-white/60">{caseStudy.role}</p>
              </div>
              <div className="bg-white/15 px-4 py-2">
                <p className="text-xs font-bold text-white tracking-wide">{caseStudy.metric}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
