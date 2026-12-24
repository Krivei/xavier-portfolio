"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Markdown from "react-markdown";
import { Icon } from "@iconify/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Globe,
  BookOpen,
} from "lucide-react";
import {
  getAdjacentProjects,
  getProjectByParam,
  ProjectLink,
} from "@/lib/projects";
import ProjectCarousel from "@/app/_components/ProjectCarousel";

function LinkIcon({ type }: { type: ProjectLink["type"] }) {
  switch (type) {
    case "github":
      return <Icon icon="mdi:github" width={17} height={17} />;
    case "figma":
      return <Icon icon="cib:figma" width={15} height={15} />;
    case "live":
      return <Globe size={16} />;
    case "paper":
      return <BookOpen size={16} />;
    case "doc":
      return <FileText size={16} />;
    default:
      return <ArrowUpRight size={16} />;
  }
}

export default function ProjectPage() {
  const params = useParams();
  const projectParam = params.slugs;
  const rawParam = Array.isArray(projectParam) ? projectParam[0] : projectParam;
  const project = rawParam ? getProjectByParam(rawParam) : undefined;

  if (!project) {
    return (
      <div className="min-h-screen w-full bg-background text-foreground flex flex-col items-center justify-center px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground mb-3">
          404 / Not Found
        </p>
        <h1 className="font-handwriting text-5xl mb-4">Project not found</h1>
        <p className="text-muted-foreground mb-8 max-w-md">
          The project you&apos;re looking for doesn&apos;t exist or may have
          moved.
        </p>
        <Link
          href="/?section=projects"
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:opacity-85 transition-opacity"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>
      </div>
    );
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <div className="relative min-h-screen w-full bg-background text-foreground overflow-x-hidden">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-between">
          <Link
            href="/?section=projects"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            <span className="font-handwriting text-xl leading-none">
              All Projects
            </span>
          </Link>

          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Case Study {project.index}
          </span>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 pt-12 pb-24">
        {/* Title & Metadata */}
        <div className="animate-fade-up mb-10 md:mb-12">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="border border-border bg-card px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-foreground">
              {project.category}
            </span>
            <span className="border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground">
              {project.year}
            </span>
          </div>

          <h1 className="font-handwriting text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] text-foreground tracking-wide leading-[1.08]">
            {project.title}
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-muted-foreground font-light max-w-3xl leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Gallery + Details Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Interactive Image Gallery */}
          <div className="lg:col-span-7 animate-fade-up delay-100">
            <ProjectCarousel images={project.images} title={project.title} />
          </div>

          {/* Right: Structured Metadata & Actions */}
          <aside className="lg:col-span-5 flex flex-col gap-6 animate-fade-up delay-200">
            <div className="border border-border bg-card p-6 sm:p-7 flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4 pb-5 border-b border-border">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
                    Role
                  </p>
                  <p className="text-sm text-foreground font-medium">
                    {project.role}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
                    Year
                  </p>
                  <p className="text-sm text-foreground font-medium">
                    {project.year}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
                  Stack &amp; Tools
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="border border-border bg-background/60 px-3 py-1 font-mono text-xs text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {project.links.length > 0 && (
                <div className="pt-4 border-t border-border flex flex-col gap-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
                    Links
                  </p>
                  {project.links.map((link, idx) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center justify-between px-4 py-3 text-sm transition-all duration-300 ${
                        idx === 0
                          ? "bg-foreground text-background font-medium hover:opacity-85"
                          : "border border-border bg-background/60 text-foreground hover:border-foreground"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <LinkIcon type={link.type} />
                        {link.label}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Project Narrative */}
            <div className="border border-border bg-card/70 p-6 sm:p-7">
              <h2 className="font-handwriting text-2xl sm:text-3xl text-foreground mb-4">
                About the project
              </h2>
              <div className="space-y-4 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                <Markdown
                  components={{
                    p: ({ children }) => (
                      <p className="text-muted-foreground leading-relaxed">{children}</p>
                    ),
                    strong: ({ children }) => (
                      <strong className="font-medium text-foreground">
                        {children}
                      </strong>
                    ),
                    a: ({ ...props }) => (
                      <a
                        {...props}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-foreground/40 underline-offset-4 text-foreground hover:decoration-foreground transition-colors"
                      />
                    ),
                  }}
                >
                  {project.description}
                </Markdown>
              </div>
            </div>
          </aside>
        </div>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-20 pt-10 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="group flex flex-col gap-1.5 border border-border bg-card p-6 transition-all duration-300 hover:border-foreground"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                <ArrowLeft
                  size={13}
                  className="transition-transform group-hover:-translate-x-1"
                />
                Previous Project
              </span>
              <span className="font-handwriting text-2xl sm:text-3xl text-foreground">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group flex flex-col items-end text-right gap-1.5 border border-border bg-card p-6 transition-all duration-300 hover:border-foreground"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Next Project
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
              <span className="font-handwriting text-2xl sm:text-3xl text-foreground">
                {next.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>
    </div>
  );
}
