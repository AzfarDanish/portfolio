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

      {/* About — wave divider at top */}
      <div className="relative">
        <SectionDivider prevBg="#ffffff" nextBg="#0f172a" type="wave" height={100} />
        <About />
      </div>

      {/* Services — curve divider at top */}
      <div className="relative">
        <SectionDivider prevBg="#0f172a" nextBg="#ffffff" type="curve" height={80} />
        <Services />
      </div>

      {/* Skills — arrow divider at top */}
      <div className="relative">
        <SectionDivider prevBg="#ffffff" nextBg="#1e293b" type="arrow" height={80} />
        <Skills />
      </div>

      {/* Projects — mountains divider at top */}
      <div className="relative">
        <SectionDivider prevBg="#1e293b" nextBg="#ffffff" type="mountains" height={90} />
        <Projects />
      </div>

      {/* Testimonials — bubble divider at top */}
      <div className="relative">
        <SectionDivider prevBg="#ffffff" nextBg="#2563eb" type="bubble" height={70} />
        <Testimonials />
      </div>

      {/* Awards — skew divider at top */}
      <div className="relative">
        <SectionDivider prevBg="#2563eb" nextBg="#f8fafc" type="skew" height={80} />
        <Awards />
      </div>

      {/* Workshops — steps divider at top */}
      <div className="relative">
        <SectionDivider prevBg="#f8fafc" nextBg="#ffffff" type="steps" height={70} />
        <Workshops />
      </div>

      {/* Contact — angle divider at top */}
      <div className="relative">
        <SectionDivider prevBg="#ffffff" nextBg="#0f172a" type="angle" height={120} />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
