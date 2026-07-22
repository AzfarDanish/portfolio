import Image from "next/image";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col bg-white overflow-hidden">
      {/* Nav */}
      <header className="relative z-10 pt-6 md:pt-10 px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <a href="#" className="text-sm font-bold tracking-tight text-ink shrink-0">
            AZFAR DANISH
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-xs tracking-wide text-muted hover:text-ink transition-colors font-medium">
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="text-xs font-medium text-white bg-blue px-5 py-2 hover:bg-navy transition-colors hidden md:inline-block">
            Get a website
          </a>
          <div className="md:hidden flex items-center gap-4 overflow-x-auto no-scrollbar">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-xs tracking-wide whitespace-nowrap text-muted hover:text-ink transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Hero content */}
      <div className="flex-1 flex flex-col md:flex-row items-center max-w-6xl mx-auto px-6 md:px-12 lg:px-16 py-10 md:py-0">
        <div className="flex-1 z-10">
          <p className="text-xs font-bold text-muted tracking-widest mb-4">
            MALAYSIA-BASED — NEXT.JS + TYPESCRIPT
          </p>
          <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] text-ink mb-6 max-w-lg">
            I make websites that pay for themselves.
          </h1>
          <p className="text-base text-muted leading-relaxed mb-8 max-w-md">
            I build fast, conversion-focused websites for Malaysian businesses.
            9 projects shipped. Every site built with Next.js and TypeScript.
          </p>
          <div className="flex gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 bg-ink text-white px-6 py-3 text-sm font-medium hover:bg-blue transition-colors">
              See my work
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 border border-[#e2e2e2] text-ink px-6 py-3 text-sm font-medium hover:bg-emerald hover:text-white hover:border-emerald transition-colors">
              Get a quote
            </a>
          </div>
          <p className="text-xs text-muted/50 mt-4">
            Inquiries respond within 24 hours • Malaysia-based, remote-friendly
          </p>
        </div>

        <div className="md:w-[45%] mt-10 md:mt-0 relative">
          <Image
            src="/hero_image.png"
            alt="Azfar"
            width={1448}
            height={1086}
            className="w-full h-auto relative z-10"
            priority
          />
        </div>
      </div>
    </section>
  );
}
