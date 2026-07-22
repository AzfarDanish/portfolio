import { testimonials } from "@/lib/data";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-blue text-white">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="text-sm text-white/60 mb-4 font-medium">From people I&apos;ve worked with</p>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-3">
            Kind words
          </h2>
          <p className="text-sm text-white/70 mb-14 max-w-md">
            I don&apos;t collect testimonials — these are unsolicited messages from people I&apos;ve built for.
          </p>
        </Reveal>

        <Reveal variant="stagger">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((item) => (
              <div key={item.author} className="bg-white/10 p-7">
                <p className="text-sm text-white/85 leading-relaxed mb-5 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="border-t border-white/15 pt-4">
                  <p className="text-sm font-bold text-white">{item.author}</p>
                  <p className="text-xs text-white/60">{item.role}</p>
                </div>
              </div>
            ))}
            {testimonials.length === 0 && (
              <p className="text-sm text-white/60">
                No testimonials collected yet. I let my work speak.
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
