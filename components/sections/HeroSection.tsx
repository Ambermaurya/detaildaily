import { ArrowRight, Check, MapPin, ShieldCheck, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import type { BusinessSettings } from "@/lib/types";

interface HeroSectionProps {
  settings: BusinessSettings;
}

const STUDIO_STANDARDS = [
  {
    code: "01",
    label: "By Appointment",
    detail: "Unhurried 1-on-1 studio focus in Telford",
  },
  {
    code: "02",
    label: "Safe-Wash Process",
    detail: "Snow foam pre-wash, dedicated tools & filtered drying",
  },
  {
    code: "03",
    label: "LED Paint Inspection",
    detail: "Controlled directional lighting on every panel",
  },
  {
    code: "04",
    label: "Tailored Scope",
    detail: "Agreed around your vehicle's exact condition",
  },
];

export function HeroSection({ settings }: HeroSectionProps) {
  const hasVerifiedRating =
    typeof settings.google_rating === "number" &&
    typeof settings.google_review_count === "number" &&
    settings.google_review_count > 0;

  return (
    <section className="relative w-full bg-[#080808] border-b border-[#1E1E1E] overflow-hidden">
      {/* Subtle ambient studio lighting behind hero copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-white/[0.035] blur-[120px]"
      />

      <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100vh-76px)]">
        {/* Left Column: Editorial Content (renders immediately at opacity:1 for instant LCP) */}
        <div className="lg:col-span-5 relative flex flex-col justify-center px-5 sm:px-8 lg:pl-12 lg:pr-10 py-11 sm:py-16 lg:py-20 bg-[#080808] studio-grid-bg z-10">
          <div className="dd-hero-enter mb-7">
            {hasVerifiedRating ? (
              <div className="inline-flex flex-col gap-1 rounded-[6px] border border-[#2A2A2A] bg-[#111111]/90 px-4 py-2.5 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#080808]"
                  >
                    G
                  </span>
                  <span className="text-xs font-semibold text-white">
                    {settings.google_rating?.toFixed(1)}
                  </span>
                  <div className="flex items-center gap-0.5 text-white">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3 w-3 fill-white text-white"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-[#A6A6A6]">
                  {settings.business_name} · {settings.google_review_count} verified
                  reviews
                </p>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#2A2A2A] bg-[#111111]/90 px-4 py-2 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                <MapPin className="h-3.5 w-3.5 text-[#D5D5D5]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D5D5D5]">
                  {settings.city}, {settings.country} · By Appointment
                </span>
              </div>
            )}
          </div>

          <h1 className="font-[family-name:var(--font-sora)] text-[30px] sm:text-[44px] xl:text-[52px] font-bold leading-[1.08] tracking-[-0.03em] text-white mb-5">
            {settings.hero_headline}
          </h1>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#A6A6A6] max-w-md mb-8">
            {settings.hero_description}
          </p>

          <ul className="flex flex-col gap-3.5 mb-9">
            {settings.hero_highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#080808] shadow-[0_0_16px_rgba(255,255,255,0.2)]">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
                <span className="text-sm font-medium text-white">{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <ButtonLink
              href="/request-a-quote"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto shadow-[0_12px_32px_rgba(255,255,255,0.12)]"
            >
              GET A FREE QUOTE
              <ArrowRight className="h-4 w-4 shrink-0" />
            </ButtonLink>
            <ButtonLink
              href="/services"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              EXPLORE SERVICES
            </ButtonLink>
          </div>
        </div>

        {/* Right Column: Dominant Cinematic Automotive Photography */}
        <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[420px] lg:min-h-full overflow-hidden bg-[#0D0D0D]">
          <div className="relative h-full w-full min-h-[280px] sm:min-h-[420px] lg:min-h-[620px]">
            <Image
              src={settings.hero_image_url}
              alt={`${settings.business_name} automotive detailing studio in ${settings.city}`}
              fill
              priority
              quality={85}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
            />
            {/* Multi-stop editorial blend into left column on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-32 bg-gradient-to-r from-[#080808] via-[#080808]/60 to-transparent lg:block"
            />
            {/* Top & bottom studio vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#080808]/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080808] via-[#080808]/45 to-transparent"
            />

            {/* Floating Glassmorphic Studio Craft Strip */}
            <div className="absolute inset-x-3 bottom-3 sm:inset-x-6 sm:bottom-6 z-10 flex flex-wrap items-center justify-between gap-2 sm:gap-3 rounded-lg border border-white/10 bg-[#080808]/80 px-3.5 py-2.5 sm:px-4 sm:py-3 backdrop-blur-md">
              <div className="flex items-center gap-2 text-[11px] sm:text-xs text-[#D5D5D5]">
                <Sparkles className="h-3.5 w-3.5 text-white shrink-0" />
                <span className="font-medium text-white">
                  Studio-Grade Preparation
                </span>
                <span className="hidden sm:inline text-[#737373]">·</span>
                <span className="hidden sm:inline text-[#A6A6A6]">
                  Directional LED Inspection &amp; Surface Care
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#D5D5D5]">
                <ShieldCheck className="h-3.5 w-3.5 text-white shrink-0" />
                <span>{settings.city}, UK</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Architectural Studio Standards Strip */}
      <div className="border-t border-[#1A1A1A] bg-[#0B0B0B]">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_STANDARDS.map((item, idx) => (
            <div
              key={item.code}
              className={`px-5 sm:px-8 py-4 sm:py-5 flex items-start gap-3.5 border-[#1A1A1A] ${
                idx < 3 ? "border-b lg:border-b-0" : ""
              } ${idx < 2 ? "sm:border-b lg:border-b-0" : "sm:border-b-0"} ${
                idx % 2 === 0 ? "sm:border-r" : ""
              } ${idx < 3 ? "lg:border-r" : ""}`}
            >
              <span className="font-[family-name:var(--font-sora)] text-[11px] font-semibold tracking-[0.2em] text-[#737373] mt-0.5">
                {item.code}
              </span>
              <div>
                <p className="font-[family-name:var(--font-sora)] text-xs font-semibold uppercase tracking-[0.12em] text-white">
                  {item.label}
                </p>
                <p className="text-xs text-[#A6A6A6] mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
