import Image from "next/image";
import { profile } from "@/lib/data";

const SHOW_PHOTO = true;
const PHOTO_SRC = "/photo.png";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 px-6 md:px-12 lg:px-16 w-full">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          $ cat ~/about
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
        {/* Left: photo + terminal bio */}
        <div>
          {/* Photo with terminal frame */}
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
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[#c0c0c0]">
                  <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                <span className="font-mono text-[0.5625rem] text-[#c0c0c0] tracking-widest uppercase text-center px-4 leading-loose">
                  Add photo.jpg<br />to /public
                </span>
              </div>
            )}
          </div>

          <div className="space-y-1 mb-8">
            <div className="font-mono text-xs text-muted mb-4">$ whoami --bio</div>
            {profile.bio.map((para, i) => (
              <p key={i} className="font-mono text-sm md:text-base text-muted leading-relaxed terminal-output">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Right: system info output */}
        <div>
          <div className="font-mono text-xs text-muted mb-4">$ neofetch</div>
          <div className="border border-[#e2e2e2] divide-y divide-[#e2e2e2]">
            {[
              { label: "User", value: `${profile.name}@portfolio` },
              { label: "OS", value: `${profile.location}` },
              { label: "Shell", value: "zsh" },
              { label: "Projects Shipped", value: "9" },
              { label: "Awards", value: "7" },
              { label: "Focus", value: "web + mobile + AI" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-5 py-3 flex items-center justify-between hover:bg-[#f0efeb] transition-colors"
              >
                <span className="font-mono text-[0.6875rem] text-muted tracking-wide uppercase">
                  {stat.label}
                </span>
                <span className="font-mono text-sm text-ink font-medium">
                  {stat.value}
                </span>
              </div>
            ))}
            <div className="px-5 py-3 flex items-center justify-between hover:bg-[#f0efeb] transition-colors">
              <span className="font-mono text-[0.6875rem] text-muted tracking-wide uppercase">Contact</span>
              <a
                href={profile.links.email}
                className="font-mono text-sm text-accent hover:text-ink transition-colors"
              >
                {profile.links.email.replace("mailto:", "")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
