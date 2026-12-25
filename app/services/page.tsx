import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import GlobalLoading from "@/app/loading";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getConfirmedServices } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Detailing & Valeting Services",
  description:
    "Explore DetailDaily's automotive detailing and advanced valeting services in Telford, United Kingdom.",
  alternates: { canonical: "/services" },
};

async function ServicesContent() {
  const services = await getConfirmedServices();

  return (
    <>
      <section className="w-full bg-[#080808] pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-[#1A1A1A]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeader
              as="h1"
              eyebrow="DETAILDAILY SERVICES · TELFORD"
              title="EXPERT CARE. EXCEPTIONAL DETAIL."
              description="Discover professional vehicle care designed around the needs of your vehicle. Select a service below to review what is included or request a tailored quote."
            />
            <ButtonLink href="/request-a-quote" variant="primary" size="md">
              GET A FREE QUOTE
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          {services.length === 0 ? (
            <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-10 text-center">
              <p className="text-sm text-[#A6A6A6]">
                Service details are currently being updated. Please submit a
                quote request to discuss your vehicle requirements directly.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col rounded-lg border border-[#2A2A2A] bg-[#111111] overflow-hidden transition-colors duration-200 hover:border-[#404040]"
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D0D0D] block"
                  >
                    <Image
                      src={service.image_url}
                      alt={service.image_alt || service.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6 gap-6">
                    <div>
                      <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white mb-2.5">
                        <Link
                          href={`/services/${service.slug}`}
                          className="hover:text-[#D5D5D5] transition-colors"
                        >
                          {service.name}
                        </Link>
                      </h2>
                      <p className="text-sm text-[#A6A6A6] leading-relaxed">
                        {service.short_description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#222222]">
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
                        Request Quote
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <ProcessSection />
    </>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<GlobalLoading />}>
      <ServicesContent />
    </Suspense>
  );
}
