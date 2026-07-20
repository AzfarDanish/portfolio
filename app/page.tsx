import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Designs from "@/components/Designs";
import Awards from "@/components/Awards";
import Workshops from "@/components/Workshops";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SiteShell from "@/components/SiteShell";

export default function Home() {
  return (
    <SiteShell>
      <main className="bg-paper min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Designs />
        <Awards />
        <Workshops />
        <Contact />
        <Footer />
      </main>
    </SiteShell>
  );
}
