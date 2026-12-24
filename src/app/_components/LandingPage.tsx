"use client";

import Image from "next/image";
import { Icon } from "@iconify/react";
import { ArrowRight } from "lucide-react";

interface LandingPageProps {
  onExploreProjects?: () => void;
}

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/Krivei",
    icon: "mdi:github",
  },
  {
    label: "Email",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=xaviersipasulta@gmail.com",
    icon: "mdi:gmail",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/xavier-theodosius/",
    icon: "mdi:linkedin",
  },
];

export default function LandingPage({ onExploreProjects }: LandingPageProps) {
  const handleExplore = () => {
    if (onExploreProjects) {
      onExploreProjects();
      return;
    }
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="min-h-screen w-full flex items-center bg-background pt-20 pb-14 px-6 md:px-10"
    >
      <div className="mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
        {/* Left: Minimal Typography */}
        <div className="lg:col-span-7 flex flex-col items-start order-2 lg:order-1">
          <h1 className="animate-fade-up font-handwriting text-5xl sm:text-6xl xl:text-[5rem] leading-[1.06] text-foreground tracking-wide">
            Xavier Julian
            <br />
            Theodosius
          </h1>

          <p className="animate-fade-up delay-100 mt-5 font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-muted-foreground">
            Frontend Developer &amp; UI/UX Designer
          </p>

          <div className="animate-fade-up delay-200 mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={handleExplore}
              className="group inline-flex items-center gap-2 border-b border-foreground pb-1 font-handwriting text-2xl text-foreground hover:opacity-75 transition-opacity"
            >
              <span>See projects</span>
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <div className="flex items-center gap-4">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon icon={social.icon} width={22} height={22} />
                </a>
              ))}
            </div>
          </div>

          <p className="animate-fade-up delay-300 hidden md:block mt-12 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground/65">
            Click and hold to change reality
          </p>
        </div>

        {/* Right: Clean Graded Portrait */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="animate-fade-up delay-100 relative w-full max-w-[380px] sm:max-w-[420px] aspect-[3/4] overflow-hidden border border-border bg-card">
            <Image
              src="/assets/xavier-hero.jpg"
              alt="Xavier Julian Theodosius"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 38vw"
              className="object-cover object-[50%_58%] saturate-[0.22] contrast-[1.08] brightness-[0.92] transition-all duration-700 hover:saturate-[0.55]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
