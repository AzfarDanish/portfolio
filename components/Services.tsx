import { services } from "@/lib/data";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4 max-w-2xl">
            Here&apos;s what I charge, and what you get.
          </h2>
          <p className="text-sm text-muted mb-14 max-w-lg">
            Fixed pricing, no hidden fees. If your project doesn&apos;t fit one of these, 
            just ask — I&apos;ll quote you within a day.
          </p>
        </Reveal>

        <Reveal variant="stagger">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.title} className="border-t-4 border-blue pt-6">
                <p className="text-[0.625rem] text-muted font-bold tracking-[0.15em] uppercase mb-2">Service</p>
                <h3 className="text-xl font-bold text-ink mb-3">{service.title}</h3>
                <p className="text-sm text-muted leading-relaxed mb-5">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <span className="text-blue font-bold shrink-0">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-[#e2e2e2] pt-4">
                  <p className="text-[0.625rem] text-muted tracking-widest uppercase mb-1">Starting from</p>
                  <p className="text-2xl font-bold text-ink">{service.startingFrom}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-14 bg-[#f8fafc] p-8 -mx-6 md:-mx-12 lg:-mx-16 px-6 md:px-12 lg:px-16">
            <p className="text-sm text-muted mb-1">
              Not sure which fits? I don&apos;t upsell — I&apos;ll tell you what you actually need.
            </p>
            <a href="#contact" className="text-sm font-bold text-blue hover:text-navy transition-colors inline-flex items-center gap-1 mt-2">
              Tell me about your project
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
