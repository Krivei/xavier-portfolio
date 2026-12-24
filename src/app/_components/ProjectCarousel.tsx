"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectImage } from "@/lib/projects";

interface ProjectCarouselProps {
  images: ProjectImage[];
  title: string;
}

export default function ProjectCarousel({
  images,
  title,
}: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const activeImage = images[activeIndex];
  const hasMultiple = images.length > 1;

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % images.length);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Frame */}
      <div className="group relative aspect-[16/10] w-full overflow-hidden border border-border bg-card">
        <Image
          src={activeImage.url}
          alt={activeImage.alt || title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover transition-transform duration-500"
        />

        {/* Subtle gradient at bottom for caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

        {/* Arrows */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md hover:bg-[#f4f4f0] hover:text-[#09090b] transition-all cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md hover:bg-[#f4f4f0] hover:text-[#09090b] transition-all cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {/* Caption & Counter */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-4">
          <p className="text-xs sm:text-sm text-zinc-200 line-clamp-1">
            {activeImage.caption || activeImage.alt}
          </p>
          {hasMultiple && (
            <span className="shrink-0 font-mono text-[11px] text-zinc-300 bg-black/50 border border-white/12 rounded-full px-2.5 py-0.5 backdrop-blur-md">
              {activeIndex + 1} / {images.length}
            </span>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      {hasMultiple && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {images.map((image, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={image.url}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative aspect-[16/10] overflow-hidden border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "border-foreground opacity-100"
                    : "border-border opacity-55 hover:opacity-90 hover:border-foreground/50"
                }`}
              >
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
