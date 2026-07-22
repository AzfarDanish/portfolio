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
      <SectionDivider prevBg="#ffffff" nextBg="#0f172a" type="wave" height={100} />
      <About />

      {/* About → Services */}
      <SectionDivider prevBg="#0f172a" nextBg="#ffffff" type="curve" height={80} />
      <Services />

      {/* Services → Skills */}
      <SectionDivider prevBg="#ffffff" nextBg="#1e293b" type="arrow" height={80} />
      <Skills />

      {/* Skills → Projects */}
      <SectionDivider prevBg="#1e293b" nextBg="#ffffff" type="mountains" height={90} />
      <Projects />

      {/* Projects → Testimonials */}
      <SectionDivider prevBg="#ffffff" nextBg="#2563eb" type="bubble" height={70} />
      <Testimonials />

      {/* Testimonials → Awards */}
      <SectionDivider prevBg="#2563eb" nextBg="#f8fafc" type="skew" height={70} />
      <Awards />

      {/* Awards → Workshops — skipped (secondary sections) */}

      <Workshops />

      {/* Workshops → Contact — above contact, below "I also teach" */}
      <SectionDivider prevBg="#ffffff" nextBg="#0f172a" type="steps" height={90} />
      <Contact />

      {/* Contact → Footer */}
      <SectionDivider prevBg="#0f172a" nextBg="#000000" type="angle" height={100} />
      <Footer />
    </main>
  );
}
