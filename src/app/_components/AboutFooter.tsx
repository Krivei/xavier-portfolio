"use client";

import { Icon } from "@iconify/react";

export default function AboutFooter() {
  return (
    <footer
      id="about"
      className="w-full border-t border-border bg-background pt-20 pb-12 px-6 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-14 border-b border-border">
          <div className="max-w-lg">
            <h2 className="font-handwriting text-4xl sm:text-5xl text-foreground mb-3">
              About
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Frontend developer and UI/UX designer. I build web, mobile, and
              game projects.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=xaviersipasulta@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-foreground/35 pb-0.5 text-sm text-foreground hover:border-foreground transition-colors"
            >
              xaviersipasulta@gmail.com
            </a>
            <a
              href="https://github.com/Krivei"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon icon="mdi:github" width={18} height={18} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/xavier-theodosius/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon icon="mdi:linkedin" width={18} height={18} />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-8 text-xs text-muted-foreground">
          <p className="font-handwriting text-lg text-foreground/80">
            Xavier Julian Theodosius
          </p>
          <p className="font-mono text-[11px]">
            &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
