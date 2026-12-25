import { ArrowRight, ArrowUpRight, Instagram, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import GlobalLoading from "@/app/loading";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getBusinessSettings } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "About DetailDaily",
  description:
    "Learn about DetailDaily's automotive detailing philosophy and vehicle care approach in Telford, United Kingdom.",
  alternates: { canonical: "/about" },
};

async function AboutContent() {
  const settings = await getBusinessSettings();

  return (
    <>
      <section className="w-full bg-[#080808] pt-16 pb-14 lg:pt-24 lg:pb-16 border-b border-[#1A1A1A]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            as="h1"
            eyebrow={`ABOUT ${settings.business_name.toUpperCase()}`}
            title="CRAFTED AROUND EVERY DETAIL."
            description={`Based in ${settings.city}, ${settings.country}, ${settings.business_name} focuses on methodical vehicle preparation, surface safety, and clean presentation.`}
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
      </section>

      <AboutSection settings={settings} showCta={false} />

      <section className="w-full bg-[#080808] py-16 lg:py-20 border-b border-[#1A1A1A]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D5D5D5] mb-3">
              01 · Surface Safety
            </p>
            <h2 className="font-[family-name:var(--font-sora)] text-lg font-semibold text-white mb-2">
              Safe Methods First
            </h2>
            <p className="text-sm text-[#A6A6A6] leading-relaxed">
              Every stage prioritises minimising wash-induced marring through
              controlled pre-washing, dedicated wheel tools, and plush drying.
            </p>
          </div>

          <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D5D5D5] mb-3">
              02 · Tailored Scope
            </p>
            <h2 className="font-[family-name:var(--font-sora)] text-lg font-semibold text-white mb-2">
              Vehicle-Specific Care
            </h2>
            <p className="text-sm text-[#A6A6A6] leading-relaxed">
              Paintwork, trim, and interior materials vary across vehicles. We
              assess each car individually before recommending a detailing scope.
            </p>
          </div>

          <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D5D5D5] mb-3">
              03 · Local Studio
            </p>
            <h2 className="font-[family-name:var(--font-sora)] text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#D5D5D5]" />
              {settings.city}, UK
            </h2>
            <p className="text-sm text-[#A6A6A6] leading-relaxed">
              Serving enthusiasts and daily drivers across {settings.city} by
              appointment, with ongoing project showcases on{" "}
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline hover:text-[#D5D5D5]"
              >
                Instagram
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <ProcessSection />
    </>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<GlobalLoading />}>
      <AboutContent />
    </Suspense>
  );
}
