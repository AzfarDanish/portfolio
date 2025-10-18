"use client"

import { useEffect, useRef, useState } from "react"
import { HomeSection } from "@/components/sections/home-section"
import { AboutSection } from "@/components/sections/about-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ContactSection } from "@/components/sections/contact-section"
import { Navigation } from "@/components/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"

export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
]

export function FullScreenPortfolio() {
  const [activeSection, setActiveSection] = useState("")
  const observerRefs = useRef<IntersectionObserver[]>([])

  useEffect(() => {
    const homeElement = document.getElementById("home");
    const sectionElements = sections.map((section) => document.getElementById(section.id));

    observerRefs.current.forEach((observer) => observer.disconnect());
    observerRefs.current = [];

    if (homeElement) {
      const homeObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && entries[0].intersectionRatio >= 0.3) {
            setActiveSection("");
            history.replaceState(null, "", "#home");
          }
        },
        { threshold: [0.3] }
      );
      homeObserver.observe(homeElement);
      observerRefs.current.push(homeObserver);
    }

    sectionElements.forEach((element) => {
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && entries[0].intersectionRatio >= 0.3) {
            setActiveSection(element.id);
            history.replaceState(null, "", `#${element.id}`);
          }
        },
        { threshold: [0.3] }
      );

      observer.observe(element);
      observerRefs.current.push(observer);
    });

    const hash = window.location.hash.replace("#", "");
    if (hash && sections.some((section) => section.id === hash)) {
      setActiveSection(hash);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      setActiveSection("");
    }

    document.documentElement.style.scrollBehavior = "smooth";

    return () => {
      observerRefs.current.forEach((observer) => observer.disconnect());
    };
  }, [sections]);

  return (
    <div className="relative">
      <Navigation activeSection={activeSection} />
      <HomeSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <ScrollToTop />
    </div>
  )
}
