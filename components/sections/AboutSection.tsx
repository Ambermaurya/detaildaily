import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { BusinessSettings } from "@/lib/types";

interface AboutSectionProps {
  settings: BusinessSettings;
  showCta?: boolean;
}

export function AboutSection({ settings, showCta = true }: AboutSectionProps) {
  return (
    <section className="w-full bg-[#111111] py-20 lg:py-28 border-b border-[#1A1A1A]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <MotionReveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#2A2A2A] bg-[#080808] shadow-2xl">
              <Image
                src={settings.about_image_url}
                alt={`${settings.business_name} detailing workshop in ${settings.city}`}
                fill
                quality={85}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#D5D5D5]">
                <span>{settings.business_name} Studio</span>
                <span className="text-[#A6A6A6]">
                  {settings.city}, {settings.country}
                </span>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-6 flex flex-col gap-6">
            <SectionHeader
              eyebrow={`ABOUT ${settings.business_name.toUpperCase()}`}
              title={settings.about_headline}
            />

            <div className="flex flex-col gap-4 text-sm sm:text-[15px] text-[#A6A6A6] leading-relaxed">
              <p>{settings.about_intro}</p>
              <p>{settings.about_philosophy}</p>
              <p>{settings.about_approach}</p>
            </div>

            {showCta && (
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <ButtonLink href="/about" variant="outline" size="md">
                  OUR APPROACH
                  <ArrowRight className="h-3.5 w-3.5" />
                </ButtonLink>
                <ButtonLink href="/request-a-quote" variant="primary" size="md">
                  REQUEST A QUOTE
                </ButtonLink>
              </div>
            )}
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
