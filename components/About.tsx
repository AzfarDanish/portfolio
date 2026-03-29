import Image from "next/image";
import { profile } from "@/lib/data";

// ─── Photo config ─────────────────────────────────────────────────────────────
// To add your photo:
//   1. Place your image at /public/photo.jpg (or .png / .webp)
//   2. Set SHOW_PHOTO to true below
//   3. Update PHOTO_SRC if your filename differs
const SHOW_PHOTO = true;
const PHOTO_SRC = "/photo.png";
// ─────────────────────────────────────────────────────────────────────────────

export default function About() {
  return (
    <section id="about" className="py-28 px-6 max-w-5xl mx-auto">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          002 / About
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* Left: photo + text */}
        <div>
          {/* Portrait slot — upper body only, object-top crop */}
          <div className="mb-10">
            {SHOW_PHOTO ? (
              <div className="relative w-48 h-60 overflow-hidden border border-[#e2e2e2]">
                <Image
                  src={PHOTO_SRC}
                  alt={`${profile.name} — portrait`}
                  fill
                  sizes="192px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            ) : (
              <div className="w-48 h-60 border border-dashed border-[#c0c0c0] flex flex-col items-center justify-center gap-3 bg-[#fafaf8]">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-[#c0c0c0]"
                >
                  <circle
                    cx="12"
                    cy="8"
                    r="3.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M4 20c0-4 3.582-7 8-7s8 3 8 7"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-mono text-[9px] text-[#c0c0c0] tracking-widest uppercase text-center px-4 leading-loose">
                  Add photo.jpg<br />to /public
                </span>
              </div>
            )}
          </div>

          <h2 className="text-4xl md:text-5xl font-sans font-light leading-tight text-ink mb-8">
            Who I am<span className="text-accent">.</span>
          </h2>
          <div className="space-y-5">
            {profile.bio.map((para, i) => (
              <p key={i} className="text-muted leading-relaxed font-light text-base">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Right: stat blocks */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Projects Shipped", value: "2+" },
            { label: "Awards Won", value: "6" },
            { label: "Focus Area", value: "web + mobile + AI" },
            { label: "Based In", value: "Malaysia" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-[#e2e2e2] p-6 hover:border-ink transition-colors duration-200"
            >
              <div className="font-mono text-3xl font-medium text-ink mb-1">
                {stat.value}
              </div>
              <div className="font-mono text-xs text-muted tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}

          {/* Contact block spanning full width */}
          <div className="col-span-2 border border-[#e2e2e2] p-6 hover:border-ink transition-colors duration-200">
            <div className="font-mono text-xs text-muted tracking-widest uppercase mb-3">
              Contact
            </div>
            <a
              href={profile.links.email}
              className="font-mono text-sm text-ink hover:text-accent transition-colors"
            >
              {profile.links.email.replace("mailto:", "")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
