"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectCategory } from "@/lib/projects";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Web",
  "Mobile",
  "Game",
  "UI/UX",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="w-full py-24 md:py-32 px-6 md:px-10 bg-background border-t border-border"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 border-b border-border pb-6">
          <h2 className="font-handwriting text-4xl sm:text-5xl md:text-6xl text-foreground tracking-wide leading-none">
            Projects
          </h2>

          {/* Minimal Underline Filter Tabs */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-1.5 text-sm transition-colors ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-1 font-mono text-[10px] text-muted-foreground">
                    {count}
                  </span>
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1px] bg-foreground transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
          {filteredProjects.map((project) => {
            const cover = project.images[0];

            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-border bg-card">
                  {cover && (
                    <Image
                      src={cover.url}
                      alt={cover.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                {/* Meta Row */}
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-handwriting text-3xl text-foreground tracking-wide group-hover:opacity-80 transition-opacity">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors">
                    <span className="font-mono text-[11px] uppercase tracking-wider">
                      {project.category} · {project.year}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>

                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                  {project.tagline}
                </p>

                <p className="mt-2.5 font-mono text-[11px] text-muted-foreground/80">
                  {project.tech.slice(0, 4).join(" / ")}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
