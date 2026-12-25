import { ArrowRight, Star } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import GlobalLoading from "@/app/loading";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  getBusinessSettings,
  getPublishedReviews,
} from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Verified customer feedback and testimonials for DetailDaily automotive detailing in Telford.",
  alternates: { canonical: "/reviews" },
};

async function ReviewsContent() {
  const [reviews, settings] = await Promise.all([
    getPublishedReviews(),
    getBusinessSettings(),
  ]);

  const hasVerifiedRating =
    typeof settings.google_rating === "number" &&
    typeof settings.google_review_count === "number" &&
    settings.google_review_count > 0;

  return (
    <>
      <section className="w-full bg-[#080808] pt-16 pb-12 lg:pt-24 lg:pb-14 border-b border-[#1A1A1A]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            as="h1"
            eyebrow="CLIENT FEEDBACK"
            title="VERIFIED CUSTOMER REVIEWS."
            description="Genuine feedback from drivers who trust DetailDaily with their vehicles."
          />

          <div className="flex flex-wrap items-center gap-4">
            {hasVerifiedRating && (
              <div className="inline-flex items-center gap-3 rounded-[6px] border border-[#2A2A2A] bg-[#111111] px-4 py-2.5">
                <span className="text-sm font-bold text-white">
                  {settings.google_rating?.toFixed(1)}
                </span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-white text-white" />
                  ))}
                </div>
                <span className="text-xs text-[#A6A6A6]">
                  ({settings.google_review_count} reviews)
                </span>
              </div>
            )}
            <ButtonLink href="/request-a-quote" variant="primary" size="md">
              REQUEST A QUOTE
              <ArrowRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <TestimonialsSection reviews={reviews} showViewAll={false} />
    </>
  );
}

export default function ReviewsPage() {
  return (
    <Suspense fallback={<GlobalLoading />}>
      <ReviewsContent />
    </Suspense>
  );
}
