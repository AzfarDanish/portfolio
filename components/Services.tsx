import { services } from "@/lib/data";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4 max-w-2xl">
            Here&apos;s what I charge, and what you get.
          </h2>
          <p className="text-sm text-muted mb-12 md:mb-16 max-w-lg">
            Fixed pricing, no surprises. If your project doesn&apos;t fit one of these, 
            I&apos;ll quote you within a day.
          </p>
        </Reveal>

        <Reveal variant="stagger">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.title} className="border-t-4 border-blue pt-6 flex flex-col gap-3">
                <p className="text-[0.625rem] text-muted font-bold tracking-[0.15em] uppercase">Service</p>
                <h3 className="text-xl font-bold text-ink">{service.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <span className="text-blue font-bold shrink-0">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-[#e2e2e2] pt-4">
                  <p className="text-[0.625rem] text-muted tracking-widest uppercase">Starting from</p>
                  <p className="text-2xl font-bold text-ink">{service.startingFrom}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
