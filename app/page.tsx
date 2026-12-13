import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-ink">
      <Header />
      <Hero />
      <Marquee
        items={[
          "Web",
          "Mobile",
          "Desktop",
          "Next.js",
          "Swift",
          "React Native",
          "TypeScript",
          "AI",
          "Supabase",
        ]}
        className="bg-lime text-ink py-4 md:py-5 border-y border-lime"
        itemClassName="font-display text-[1.25rem] md:text-[1.75rem] uppercase tracking-[0.04em] leading-none px-1"
        separator="/"
      />
      <About />
      <Projects />
      <Skills />
      <Awards />
      <Marquee
        items={[
          "Build",
          "Ship",
          "Learn",
          "Repeat",
          "Build",
          "Ship",
          "Learn",
          "Repeat",
        ]}
        reverse
        className="bg-paper text-ink py-4 md:py-5 border-y border-[#D9D9D4]"
        itemClassName="font-display text-[1.25rem] md:text-[1.75rem] uppercase tracking-[0.04em] leading-none px-1"
        separator="/"
        speed="slow"
      />
      <Contact />
      <Footer />
    </main>
  );
}
