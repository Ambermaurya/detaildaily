"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import type { GalleryProject } from "@/lib/types";
import { cn } from "@/lib/utils";

interface GalleryFilterGridProps {
  projects: GalleryProject[];
}

export function GalleryFilterGrid({ projects }: GalleryFilterGridProps) {
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, [projects]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeProject =
    lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div>
      {/* Category Filter Tabs (only categories present in project photos) */}
      {categories.length > 2 && (
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={cn(
                "rounded-[6px] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer border",
                selectedCategory === category
                  ? "bg-white text-[#080808] border-white font-semibold"
                  : "bg-[#111111] text-[#A6A6A6] border-[#2A2A2A] hover:text-white hover:border-[#404040]"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="group relative aspect-[16/11] w-full rounded-lg overflow-hidden border border-[#2A2A2A] bg-[#111111] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/40"
          >
            <Image
              src={project.image_url}
              alt={project.image_alt || project.vehicle_name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <span
              aria-hidden="true"
              className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#080808]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"
            >
              <Maximize2 className="h-3 w-3" />
            </span>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#D5D5D5]">
                {project.category}
              </p>
              <p className="font-[family-name:var(--font-sora)] text-sm font-semibold text-white mt-0.5">
                {project.vehicle_name}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {activeProject && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.vehicle_name}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-sm p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto rounded-lg border border-[#2A2A2A] bg-[#0D0D0D] shadow-2xl"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#111111]/90 text-white hover:bg-[#191919] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] max-h-[56dvh] sm:max-h-[70dvh] w-full bg-[#080808]">
              <Image
                src={activeProject.image_url}
                alt={activeProject.image_alt || activeProject.vehicle_name}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#2A2A2A] bg-[#111111] px-4 py-4 sm:px-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#A6A6A6]">
                  {activeProject.category} · {lightboxIndex + 1} /{" "}
                  {filtered.length}
                </p>
                <h2 className="font-[family-name:var(--font-sora)] text-base font-semibold text-white mt-0.5">
                  {activeProject.vehicle_name}
                </h2>
                {activeProject.description && (
                  <p className="text-xs text-[#A6A6A6] mt-1">
                    {activeProject.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <ButtonLink href="/request-a-quote" variant="outline" size="sm">
                  Request Quote
                </ButtonLink>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#191919] text-white hover:bg-[#242424] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white bg-white text-[#080808] hover:bg-[#D5D5D5] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
