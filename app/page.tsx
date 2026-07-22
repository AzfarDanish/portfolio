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

      {/* Hero → About */}
      <SectionDivider prevBg="#ffffff" nextBg="#0f172a" type="organic-wave" />
      <About />

      {/* About → Services */}
      <SectionDivider prevBg="#0f172a" nextBg="#ffffff" type="organic-wave-up" />
      <Services />

      {/* Services → Skills */}
      <SectionDivider prevBg="#ffffff" nextBg="#1e293b" type="organic-angle" />
      <Skills />

      {/* Skills → Projects */}
      <SectionDivider prevBg="#1e293b" nextBg="#ffffff" type="mountains" height={90} />
      <Projects />

      {/* Projects → Testimonials */}
      <SectionDivider prevBg="#ffffff" nextBg="#2563eb" type="organic-layered-invert" />
      <Testimonials />

      {/* Testimonials → Awards */}
      <SectionDivider prevBg="#2563eb" nextBg="#f8fafc" type="organic-layered" />
      <Awards />

      {/* Awards → Workshops — skipped (secondary sections) */}

      <Workshops />

      {/* Workshops → Contact — above contact, below "I also teach" */}
      <SectionDivider prevBg="#ffffff" nextBg="#0f172a" type="steps" height={90} />
      <Contact />

      {/* Contact → Footer */}
      <SectionDivider prevBg="#0f172a" nextBg="#000000" type="organic-arch" />
      <Footer />
    </main>
  );
}
