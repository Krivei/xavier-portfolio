"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import NavBar from "./_components/NavBar";
import LandingPage from "./_components/LandingPage";
import Projects from "./_components/Project";
import Tech from "./_components/Tech";
import AboutFooter from "./_components/AboutFooter";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "tech", label: "Skills" },
  { id: "about", label: "About" },
];

function HomeContent() {
  const searchParams = useSearchParams();
  const [activeId, setActiveId] = useState("home");

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  useEffect(() => {
    const section = searchParams.get("section");
    if (section && SECTIONS.some((s) => s.id === section)) {
      const timer = setTimeout(() => {
        scrollToSection(section);
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -45% 0px",
          threshold: 0,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <NavBar
        sections={SECTIONS}
        activeId={activeId}
        onNavigate={scrollToSection}
      />

      <main>
        <LandingPage onExploreProjects={() => scrollToSection("projects")} />
        <Projects />
        <Tech />
      </main>

      <AboutFooter />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-background" />}>
      <HomeContent />
      <Analytics />
    </Suspense>
  );
}
