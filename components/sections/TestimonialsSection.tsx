"use client";

import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ReviewItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TestimonialsSectionProps {
  reviews: ReviewItem[];
  showViewAll?: boolean;
}

function ReviewCard({
  review,
  className,
}: {
  review: ReviewItem;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.review_text.length > 210;

  return (
    <article
      className={cn(
        "flex flex-col justify-between rounded-lg border border-[#242424] bg-[#141414] p-5 transition-colors hover:border-[#3A3A3A]",
        className
      )}
    >
      <div>
        {/* Reviewer Header */}
        <div className="flex items-center gap-3 mb-3.5">
          {review.avatar_url ? (
            <div className="relative h-9 w-9 shrink-0 rounded-full overflow-hidden border border-[#2A2A2A]">
              <Image
                src={review.avatar_url}
                alt={review.author_name}
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#242424] border border-[#333333] text-xs font-semibold text-white">
              {review.author_initial || review.author_name.charAt(0).toUpperCase()}
            </div>
          )}

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-xs font-semibold text-white truncate">
                {review.author_name}
              </p>
              {review.is_verified && (
                <BadgeCheck
                  aria-label="Verified review"
                  className="h-3.5 w-3.5 shrink-0 text-[#D5D5D5]"
                />
              )}
            </div>
            <p className="text-[11px] text-[#A6A6A6]">
              {review.review_date_label}
            </p>
          </div>
        </div>

        {/* Star Rating */}
        <div
          className="flex items-center gap-0.5 mb-3"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={
                index < review.rating
                  ? "h-3.5 w-3.5 fill-white text-white"
                  : "h-3.5 w-3.5 text-[#3A3A3A]"
              }
            />
          ))}
        </div>

        {/* Review Body */}
        <p
          className={cn(
            "text-xs leading-relaxed text-[#D5D5D5]",
            !expanded && isLong && "line-clamp-6"
          )}
        >
          {review.review_text}
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-2 text-[11px] font-medium text-white/80 hover:text-white underline underline-offset-2 cursor-pointer"
          >
            {expanded ? "Show less" : "Read full review"}
          </button>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[#222222]">
        {review.thumbnail_urls && review.thumbnail_urls.length > 0 && (
          <div className="flex items-center gap-2 mb-3">
            {review.thumbnail_urls.slice(0, 3).map((thumb, i) => (
              <div
                key={i}
                className="relative h-11 w-11 rounded overflow-hidden border border-[#2A2A2A]"
              >
                <Image
                  src={thumb}
                  alt={`Vehicle cared for by DetailDaily (${review.author_name})`}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {review.source === "Google" ? (
          <div className="flex items-center gap-1.5 text-[11px] text-[#A6A6A6]">
            <span>Posted on</span>
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white text-[9px] font-bold text-[#080808]">
              G
            </span>
            <span className="font-medium text-[#D5D5D5]">Google</span>
          </div>
        ) : (
          <p className="text-[11px] text-[#A6A6A6]">Verified Customer Feedback</p>
        )}
      </div>
    </article>
  );
}

export function TestimonialsSection({
  reviews,
  showViewAll = true,
}: TestimonialsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (dir: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, el.clientWidth * 0.72);
    el.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[#080808] py-20 lg:py-28 border-b border-[#1A1A1A]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <MotionReveal className="mb-12">
          <SectionHeader
            align="center"
            eyebrow="5.0 RATED · TRUSTED BY DRIVERS IN TELFORD"
            title="WHAT OUR CUSTOMERS ARE SAYING."
            description="Genuine Google reviews from drivers who trust DetailDaily with their vehicles."
          />
        </MotionReveal>

        {reviews.length > 0 ? (
          showViewAll ? (
            /* Homepage: Horizontal Carousel */
            <div className="relative">
              <div
                ref={trackRef}
                className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2 items-stretch"
              >
                {reviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    className="w-[86%] sm:w-[48%] lg:w-[calc(25%-12px)] min-w-[260px] shrink-0 snap-start"
                  />
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between gap-4">
                <Link
                  href="/reviews"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D5D5D5] hover:text-white transition-colors"
                >
                  Read All Reviews
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => scrollTrack("prev")}
                    aria-label="Scroll reviews left"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#191919] text-white hover:bg-[#242424] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTrack("next")}
                    aria-label="Scroll reviews right"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white bg-white text-[#080808] hover:bg-[#D5D5D5] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* /reviews page: Full Responsive Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-start">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} className="h-full" />
              ))}
            </div>
          )
        ) : (
          <div className="mx-auto max-w-2xl rounded-lg border border-[#2A2A2A] bg-[#191919] p-8 sm:p-10 text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 text-[#A6A6A6]" />
              ))}
            </div>
            <h3 className="font-[family-name:var(--font-sora)] text-lg font-semibold text-white mb-2">
              Verified Reviews Published Directly by DetailDaily
            </h3>
            <p className="text-sm text-[#A6A6A6] leading-relaxed mb-6">
              We only publish genuine, owner-verified customer feedback. Once
              verified reviews are added in the studio dashboard, they appear in
              this showcase.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/request-a-quote" variant="primary" size="md">
                REQUEST A QUOTE
              </ButtonLink>
              {showViewAll && (
                <ButtonLink href="/reviews" variant="outline" size="md">
                  REVIEWS PAGE
                </ButtonLink>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
