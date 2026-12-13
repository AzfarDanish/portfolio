import Image from "next/image";
import { profile } from "@/lib/data";

const facts = [
  { label: "Based in", value: "Malaysia" },
  { label: "Focus", value: "Web, mobile, desktop" },
  { label: "Approach", value: "Build it properly, ship it" },
];

export default function About() {
  return (
    <section id="about" className="bg-paper text-ink py-20 md:py-28 lg:py-32 px-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Photo */}
          <div className="lg:col-span-5 scroll-clip">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#DADAD5]">
              <Image
                src="/photo.png"
                alt="Azfar Danish"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top grayscale hover:grayscale-0 transition-[filter] duration-700 ease-out"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 text-[0.6875rem] tracking-[0.16em] uppercase text-[#666]">
              <span>Azfar Danish</span>
              <span>Malaysia</span>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-7 lg:pt-4">
            <div className="scroll-reveal">
              <p className="text-[0.6875rem] tracking-[0.22em] uppercase text-[#666] mb-6 flex items-center gap-4">
                <span className="inline-block h-[1px] w-8 bg-ink shrink-0" />
                About
              </p>
            </div>

            <div className="scroll-reveal">
              <h2 className="font-display text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.95] tracking-[-0.01em] uppercase max-w-[900px]">
                I build things
                <br />
                people can use.
              </h2>
            </div>

            <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
              <div className="md:col-span-7 scroll-reveal">
                <p className="text-[1rem] md:text-[1.0625rem] leading-[1.85] text-[#3E3E3C]">
                  {profile.intro}
                </p>
                <p className="mt-5 text-[1rem] md:text-[1.0625rem] leading-[1.85] text-[#3E3E3C]">
                  From campus platforms to native macOS tools, I enjoy the full journey: shaping the idea, building it well, and getting it into people&apos;s hands.
                </p>
              </div>

              <div className="md:col-span-5 scroll-reveal">
                <dl className="space-y-0">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="border-t border-[#D4D4CF] py-4 flex items-baseline justify-between gap-6"
                    >
                      <dt className="text-[0.6875rem] tracking-[0.16em] uppercase text-[#666] shrink-0">
                        {fact.label}
                      </dt>
                      <dd className="text-sm text-ink text-right">{fact.value}</dd>
                    </div>
                  ))}
                  <div className="border-t border-[#D4D4CF]" />
                </dl>
              </div>
            </div>

            <div className="mt-12 md:mt-16 scroll-reveal">
              <p className="text-[0.6875rem] tracking-[0.22em] uppercase text-[#666] mb-5">
                What I work with
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-3">
                {[
                  "Next.js",
                  "React",
                  "TypeScript",
                  "Swift",
                  "React Native",
                  "Supabase",
                  "PostgreSQL",
                  "Python",
                  "Tailwind CSS",
                  "OpenAI API",
                ].map((item) => (
                  <span
                    key={item}
                    className="border border-[#CFCFCA] px-4 py-2 text-[0.8125rem] text-[#2A2A28] tracking-wide"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
