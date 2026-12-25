"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ServiceItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ServicesCarouselSectionProps {
  services: ServiceItem[];
}

export function ServicesCarouselSection({
  services,
}: ServicesCarouselSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setScrollProgress(100);
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }
    const progress = (el.scrollLeft / maxScroll) * 100;
    setScrollProgress(Math.min(100, Math.max(15, progress)));
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState, services.length]);

  const scrollByCard = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = Math.max(320, el.clientWidth * 0.68);
    el.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  if (services.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-[#080808] py-20 lg:py-28 border-b border-[#1A1A1A]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="OUR SERVICES"
            title="EXPERT CARE. EXCEPTIONAL DETAIL."
            description="Discover professional vehicle care designed around the needs of your vehicle."
          />
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D5D5D5] hover:text-white transition-colors shrink-0"
          >
            View All Services
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </MotionReveal>

        {/* Horizontal Carousel Track */}
        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
        >
          {services.map((service, index) => (
            <article
              key={service.id}
              className="group relative flex flex-col w-[86%] sm:w-[48%] lg:w-[calc(33.333%-14px)] shrink-0 snap-start rounded-lg border border-[#242424] bg-[#101010] overflow-hidden transition-[border-color,background-color,transform] duration-300 hover:border-[#424242] hover:bg-[#141414]"
            >
              {/* Subtle top specular highlight on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
              />

              <Link
                href={`/services/${service.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D0D0D] block"
              >
                <Image
                  src={service.image_url}
                  alt={service.image_alt || service.name}
                  fill
                  sizes="(max-width: 640px) 86vw, (max-width: 1024px) 48vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-black/25"
                />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center rounded-full border border-white/15 bg-[#080808]/75 px-2.5 py-1 font-[family-name:var(--font-sora)] text-[10px] font-semibold tracking-[0.18em] text-[#D5D5D5] backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6 gap-5">
                <div>
                  <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white mb-2.5">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-[#D5D5D5] transition-colors"
                    >
                      {service.name}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#A6A6A6] leading-relaxed line-clamp-3">
                    {service.short_description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#202020]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] hover:text-white transition-colors"
                  >
                    Learn More
                  </Link>
                  <Link
                    href={`/request-a-quote?service=${encodeURIComponent(service.slug)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:text-[#D5D5D5] transition-colors"
                  >
                    Quote
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Progress Track + Circular Navigation Arrows */}
        <div className="mt-8 flex items-center justify-between gap-6">
          <div className="relative h-[2px] flex-1 bg-[#242424] overflow-hidden rounded-full">
            <div
              className="absolute inset-y-0 left-0 bg-white transition-all duration-300"
              style={{ width: `${Math.max(20, scrollProgress)}%` }}
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              disabled={!canScrollPrev}
              aria-label="Previous services"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer",
                canScrollPrev
                  ? "border-[#2A2A2A] bg-[#191919] text-white hover:bg-[#252525]"
                  : "border-[#222222] bg-[#111111] text-[#555555] cursor-not-allowed"
              )}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              disabled={!canScrollNext}
              aria-label="Next services"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer",
                canScrollNext
                  ? "border-white bg-white text-[#080808] hover:bg-[#D5D5D5]"
                  : "border-[#222222] bg-[#111111] text-[#555555] cursor-not-allowed"
              )}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
