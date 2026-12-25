"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { BusinessSettings } from "@/lib/types";

interface ContactSectionProps {
  settings: BusinessSettings;
}

export function ContactSection({ settings }: ContactSectionProps) {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section className="w-full bg-[#080808] py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <MotionReveal className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <SectionHeader
                eyebrow="VISIT & ENQUIRE"
                title="TELFORD DETAILING STUDIO."
                description="Serving drivers across Telford and the surrounding area by appointment. Submit a quote request to discuss your vehicle."
              />

              <div className="mt-8 grid grid-cols-1 gap-4">
                <div className="flex items-start gap-3.5 rounded-lg border border-[#2A2A2A] bg-[#111111] p-4">
                  <MapPin className="h-4 w-4 text-[#D5D5D5] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                      Location
                    </p>
                    <p className="text-sm text-[#A6A6A6] mt-1">
                      {settings.address_line ||
                        `${settings.city}, ${settings.country} (Exact studio address provided upon booking confirmation)`}
                    </p>
                    {settings.google_directions_url && (
                      <a
                        href={settings.google_directions_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-white hover:underline mt-2"
                      >
                        Directions to {settings.city}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-lg border border-[#2A2A2A] bg-[#111111] p-4">
                  <Instagram className="h-4 w-4 text-[#D5D5D5] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                      Instagram
                    </p>
                    <a
                      href={settings.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#D5D5D5] hover:text-white mt-1"
                    >
                      {settings.instagram_handle}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {(settings.phone || settings.email || settings.opening_hours) && (
                  <div className="flex flex-col gap-3 rounded-lg border border-[#2A2A2A] bg-[#111111] p-4">
                    {settings.phone && (
                      <div className="flex items-center gap-3 text-sm">
                        <Phone className="h-4 w-4 text-[#D5D5D5] shrink-0" />
                        <a
                          href={`tel:${settings.phone}`}
                          className="text-[#D5D5D5] hover:text-white"
                        >
                          {settings.phone}
                        </a>
                      </div>
                    )}
                    {settings.email && (
                      <div className="flex items-center gap-3 text-sm">
                        <Mail className="h-4 w-4 text-[#D5D5D5] shrink-0" />
                        <a
                          href={`mailto:${settings.email}`}
                          className="text-[#D5D5D5] hover:text-white"
                        >
                          {settings.email}
                        </a>
                      </div>
                    )}
                    {settings.opening_hours && (
                      <div className="flex items-center gap-3 text-sm">
                        <Clock className="h-4 w-4 text-[#D5D5D5] shrink-0" />
                        <span className="text-[#A6A6A6]">
                          {settings.opening_hours}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div>
              <ButtonLink
                href="/request-a-quote"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                REQUEST A QUOTE
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] w-full rounded-lg border border-[#2A2A2A] bg-[#111111] overflow-hidden">
              {settings.google_maps_embed_url && mapLoaded ? (
                <iframe
                  title={`${settings.business_name} Telford Location Map`}
                  src={settings.google_maps_embed_url}
                  className="h-full min-h-[300px] sm:min-h-[380px] w-full border-0 grayscale invert contrast-90 opacity-85"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="relative flex h-full min-h-[300px] sm:min-h-[380px] flex-col items-center justify-center p-6 sm:p-8 text-center studio-grid-bg">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_65%)]"
                  />
                  <div className="relative z-10 flex flex-col items-center gap-4 max-w-md">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#333333] bg-[#191919] text-white shadow-[0_0_24px_rgba(255,255,255,0.08)]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D5D5D5]">
                        Studio Service Area
                      </p>
                      <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white mt-1.5">
                        {settings.city}, {settings.country}
                      </h3>
                      <p className="text-xs text-[#A6A6A6] mt-2 leading-relaxed">
                        {settings.address_line ||
                          "Operating by appointment in Telford. Exact studio coordinates are shared upon booking confirmation."}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      {settings.google_maps_embed_url && (
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => setMapLoaded(true)}
                        >
                          Load Interactive Map
                        </Button>
                      )}
                      {settings.google_directions_url && (
                        <ButtonLink
                          href={settings.google_directions_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="outline"
                          size="sm"
                        >
                          Open Google Maps
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </ButtonLink>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
