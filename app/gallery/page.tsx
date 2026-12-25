import { ArrowRight, ArrowUpRight, Instagram } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import GlobalLoading from "@/app/loading";
import { GalleryFilterGrid } from "@/components/gallery/GalleryFilterGrid";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  getBusinessSettings,
  getGalleryProjects,
} from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Portfolio & Vehicle Gallery",
  description:
    "Explore vehicles detailed and prepared by DetailDaily in Telford, United Kingdom.",
  alternates: { canonical: "/gallery" },
};

async function GalleryContent() {
  const [projects, settings] = await Promise.all([
    getGalleryProjects(),
    getBusinessSettings(),
  ]);

  return (
    <section className="w-full bg-[#080808] pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            as="h1"
            eyebrow="PORTFOLIO"
            title="EVERY DETAIL TELLS A STORY."
            description="Explore a selection of vehicles cared for by DetailDaily. Follow our latest studio work on Instagram."
          />

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={settings.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[6px] border border-[#2A2A2A] bg-[#111111] px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#191919] transition-colors"
            >
              <Instagram className="h-4 w-4" />
              {settings.instagram_handle}
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A6A6A6]" />
            </a>
            <ButtonLink href="/request-a-quote" variant="primary" size="md">
              GET A QUOTE
              <ArrowRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>
        </div>

        <GalleryFilterGrid projects={projects} />
      </div>
    </section>
  );
}

export default function GalleryPage() {
  return (
    <Suspense fallback={<GlobalLoading />}>
      <GalleryContent />
    </Suspense>
  );
}
