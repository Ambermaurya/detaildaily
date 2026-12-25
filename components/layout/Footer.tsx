import { ArrowUpRight, Instagram, MapPin } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";
import type { BusinessSettings, ServiceItem } from "@/lib/types";

interface FooterProps {
  settings: BusinessSettings;
  services: ServiceItem[];
}

export function Footer({ settings, services }: FooterProps) {
  return (
    <footer className="border-t border-[#2A2A2A] bg-[#080808] text-[#A6A6A6]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-[#A6A6A6] max-w-sm">
              Professional automotive detailing and advanced valeting in{" "}
              {settings.city}, {settings.country}. Dedicated to surface
              craftsmanship, presentation, and unhurried vehicle care.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[6px] border border-[#2A2A2A] bg-[#111111] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#191919] transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                {settings.instagram_handle}
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A6A6A6]" />
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#A6A6A6]">
                <MapPin className="h-3.5 w-3.5 text-[#D5D5D5]" />
                {settings.city}, {settings.country}
              </span>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Explore
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-white transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/reviews"
                  className="hover:text-white transition-colors"
                >
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Enquiry / Contact Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Request a Quote
            </h3>
            <p className="text-sm text-[#A6A6A6] leading-relaxed">
              Share your vehicle details and preferred service for a tailored
              detailing recommendation.
            </p>
            <div className="flex flex-col gap-1.5 text-xs text-[#A6A6A6]">
              <span>
                Address:{" "}
                <span className="text-[#D5D5D5]">
                  {settings.address_line || `${settings.city}, ${settings.country} (Studio address confirmed upon enquiry)`}
                </span>
              </span>
              {settings.phone && (
                <span>
                  Phone:{" "}
                  <a
                    href={`tel:${settings.phone}`}
                    className="text-white hover:underline"
                  >
                    {settings.phone}
                  </a>
                </span>
              )}
              {settings.email && (
                <span>
                  Email:{" "}
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-white hover:underline"
                  >
                    {settings.email}
                  </a>
                </span>
              )}
              {settings.opening_hours && (
                <span>
                  Hours:{" "}
                  <span className="text-[#D5D5D5]">{settings.opening_hours}</span>
                </span>
              )}
            </div>
            <div className="pt-1">
              <ButtonLink href="/request-a-quote" variant="primary" size="md">
                GET A FREE QUOTE
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#1E1E1E] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#888888]">
          <p>
            © {new Date().getFullYear()} {settings.business_name}. Automotive
            Detailing &amp; Advanced Valeting.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link href="/request-a-quote" className="hover:text-white transition-colors">
              Request a Quote
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              {settings.city}, UK
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
