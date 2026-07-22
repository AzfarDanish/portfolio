import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Awards from "@/components/Awards";
import Workshops from "@/components/Workshops";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />

      <div className="relative">
        <SectionDivider prevBg="#ffffff" nextBg="#0f172a" type="fade" />
        <About />
      </div>

      <div className="relative">
        <SectionDivider prevBg="#0f172a" nextBg="#ffffff" type="line" />
        <Services />
      </div>

      <SectionDivider prevBg="#ffffff" nextBg="#1e293b" type="fade" />
      <Skills />

      <div className="relative">
        <SectionDivider prevBg="#1e293b" nextBg="#ffffff" type="line" />
        <Projects />
      </div>

      <div className="relative">
        <SectionDivider prevBg="#ffffff" nextBg="#2563eb" type="fade" />
        <Testimonials />
      </div>

      <SectionDivider prevBg="#2563eb" nextBg="#f8fafc" type="fade" />
      <Awards />

      <SectionDivider prevBg="#f8fafc" nextBg="#ffffff" type="fade" />
      <Workshops />

      <div className="relative">
        <SectionDivider prevBg="#ffffff" nextBg="#0f172a" type="line" />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
