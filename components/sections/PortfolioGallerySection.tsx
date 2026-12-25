"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { GalleryProject } from "@/lib/types";

interface PortfolioGallerySectionProps {
  projects: GalleryProject[];
}

export function PortfolioGallerySection({
  projects,
}: PortfolioGallerySectionProps) {
  const featuredList = projects.filter((p) => p.is_featured).slice(0, 5);
  const displayProjects =
    featuredList.length >= 5 ? featuredList : projects.slice(0, 5);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + displayProjects.length) % displayProjects.length
    );
  }, [displayProjects.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % displayProjects.length
    );
  }, [displayProjects.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  if (displayProjects.length === 0) {
    return null;
  }

  const mainProject = displayProjects[0];
  const secondaryProjects = displayProjects.slice(1, 5);
  const activeProject =
    lightboxIndex !== null ? displayProjects[lightboxIndex] : null;

  return (
    <section className="w-full bg-[#080808] py-20 lg:py-28 border-b border-[#1A1A1A]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="PORTFOLIO"
            title="EVERY DETAIL TELLS A STORY."
            description="Explore a selection of vehicles cared for by DetailDaily."
          />
          <ButtonLink href="/gallery" variant="outline" size="md">
            VIEW ALL PROJECTS
            <ArrowRight className="h-3.5 w-3.5" />
          </ButtonLink>
        </MotionReveal>

        {/* Reference Asymmetric 1 + 4 Grid */}
        <MotionReveal delay={0.08}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4">
            {/* Large Featured Image on the Left */}
            {mainProject && (
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px] w-full rounded-lg border border-[#242424] hover:border-[#404040] overflow-hidden bg-[#111111] group text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/40 transition-colors"
                aria-label={`View project: ${mainProject.vehicle_name}`}
              >
                <Image
                  src={mainProject.image_url}
                  alt={mainProject.image_alt || mainProject.vehicle_name}
                  fill
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#080808]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 sm:p-6">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#D5D5D5]">
                    {mainProject.category}
                  </p>
                  <p className="font-[family-name:var(--font-sora)] text-base sm:text-lg font-semibold text-white mt-0.5">
                    {mainProject.vehicle_name}
                  </p>
                </div>
              </button>
            )}

            {/* 4 Smaller Images on the Right (2x2 Grid) */}
            <div className="lg:col-span-6 grid grid-cols-1 min-[420px]:grid-cols-2 gap-3.5 sm:gap-4">
              {secondaryProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx + 1)}
                  className="relative aspect-[16/11] w-full rounded-lg border border-[#242424] hover:border-[#404040] overflow-hidden bg-[#111111] group text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/40 transition-colors"
                  aria-label={`View project: ${project.vehicle_name}`}
                >
                  <Image
                    src={project.image_url}
                    alt={project.image_alt || project.vehicle_name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#080808]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"
                  >
                    <Maximize2 className="h-3 w-3" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-3.5 sm:p-4">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#D5D5D5]">
                      {project.category}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">
                      {project.vehicle_name}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Lightbox Modal */}
      {activeProject && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.vehicle_name}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto rounded-lg border border-[#2A2A2A] bg-[#0D0D0D] shadow-2xl"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#111111]/90 text-white hover:bg-[#191919] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] max-h-[56dvh] sm:max-h-[70dvh] w-full bg-[#080808]">
              <Image
                src={activeProject.image_url}
                alt={activeProject.image_alt || activeProject.vehicle_name}
                fill
                quality={85}
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#2A2A2A] bg-[#111111] px-4 py-4 sm:px-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#A6A6A6]">
                  {activeProject.category} · {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(displayProjects.length).padStart(2, "0")}
                </p>
                <h3 className="font-[family-name:var(--font-sora)] text-base font-semibold text-white mt-0.5">
                  {activeProject.vehicle_name}
                </h3>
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
                    aria-label="Previous image"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#191919] text-white hover:bg-[#242424] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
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
    </section>
  );
}
