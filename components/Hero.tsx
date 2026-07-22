import Image from "next/image";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col bg-white pt-20">
      <header className="fixed top-0 left-0 right-0 z-50 pt-4 md:pt-5 px-6 md:px-12 lg:px-16 bg-white">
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
          <a href="#contact" className="text-xs font-bold text-white bg-blue px-5 py-2.5 hover:bg-navy transition-colors hidden md:inline-block shadow-sm">
            Get a website
          </a>
          <div className="md:hidden flex items-center">
            <MobileMenu />
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row items-center max-w-6xl mx-auto px-6 md:px-12 lg:px-16 py-10 md:py-0">
        <div className="flex-1 z-10">
          <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] text-ink mb-6 max-w-lg">
            I make websites that pay for themselves.
          </h1>
          <p className="text-base text-muted leading-relaxed mb-8 max-w-md">
            9 projects shipped. Every site built with Next.js and TypeScript.
            Fast, conversion-focused, built for Malaysian businesses.
          </p>
          <div className="flex gap-4">
            <a href="#contact" className="inline-flex items-center gap-2 bg-ink text-white px-7 py-3.5 text-sm font-bold hover:bg-blue transition-colors shadow-sm">
              Get your website
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#projects" className="text-xs text-muted hover:text-ink transition-colors self-center">
              See work →
            </a>
          </div>
        </div>

        <div className="md:w-[40%] mt-10 md:mt-0 relative">
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none" />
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

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[10px] text-muted tracking-widest uppercase">Scroll</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M4 6l4 4 4-4" stroke="#6b6b6b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
