import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import GlobalLoading from "@/app/loading";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ButtonLink } from "@/components/ui/Button";
import {
  getConfirmedServices,
  getServiceBySlug,
} from "@/lib/supabase/queries";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: `${service.name} in Telford`,
    description: service.short_description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices] = await Promise.all([
    getServiceBySlug(slug),
    getConfirmedServices(),
  ]);

  if (!service) {
    notFound();
  }

  const otherServices = allServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <section className="w-full bg-[#080808] pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-[#1A1A1A]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A6A6A6] hover:text-white transition-colors mb-10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D5D5D5] mb-3">
                DETAILDAILY SERVICE · TELFORD
              </p>
              <h1 className="font-[family-name:var(--font-sora)] text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.02em] leading-[1.1] text-white mb-6">
                {service.name}
              </h1>
              <p className="text-base text-[#D5D5D5] leading-relaxed mb-5">
                {service.short_description}
              </p>
              <p className="text-sm sm:text-[15px] text-[#A6A6A6] leading-relaxed mb-8">
                {service.full_description}
              </p>

              {service.included_items.length > 0 && (
                <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6 mb-8">
                  <h2 className="font-[family-name:var(--font-sora)] text-sm font-semibold uppercase tracking-[0.14em] text-white mb-4">
                    What This Service Covers
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {service.included_items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#080808]">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span className="text-sm text-[#D5D5D5]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.ideal_for && (
                <p className="text-xs text-[#A6A6A6] mb-8">
                  <span className="font-semibold uppercase tracking-[0.12em] text-white">
                    Ideal For:{" "}
                  </span>
                  {service.ideal_for}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
                <ButtonLink
                  href={`/request-a-quote?service=${encodeURIComponent(service.slug)}`}
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  REQUEST QUOTE FOR {service.name.toUpperCase()}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#2A2A2A] bg-[#111111]">
                <Image
                  src={service.image_url}
                  alt={service.image_alt || service.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {otherServices.length > 0 && (
            <div className="mt-20 pt-14 border-t border-[#1E1E1E]">
              <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white mb-6">
                Other Detailing Services
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {otherServices.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className="group rounded-lg border border-[#2A2A2A] bg-[#111111] p-5 hover:border-[#404040] transition-colors"
                  >
                    <h3 className="font-[family-name:var(--font-sora)] text-base font-semibold text-white mb-2 group-hover:text-[#D5D5D5]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#A6A6A6] line-clamp-2">
                      {item.short_description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <ProcessSection />
    </>
  );
}

export default function ServiceDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<GlobalLoading />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
