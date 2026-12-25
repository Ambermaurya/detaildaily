import type { Metadata } from "next";
import { Suspense } from "react";
import GlobalLoading from "@/app/loading";
import { QuoteWizard } from "@/components/quote/QuoteWizard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getConfirmedServices } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a tailored automotive detailing or valeting quote from DetailDaily in Telford, United Kingdom.",
  alternates: { canonical: "/request-a-quote" },
};

async function QuotePageContent({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [{ service }, services] = await Promise.all([
    searchParams,
    getConfirmedServices(),
  ]);

  return (
    <section className="w-full bg-[#080808] pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <div className="mb-10">
          <SectionHeader
            as="h1"
            eyebrow="TAILORED ENQUIRY · TELFORD"
            title="REQUEST A QUOTE."
            description="Complete the steps below with your vehicle details and requirements. We review every enquiry individually and respond directly."
          />
        </div>

        <QuoteWizard services={services} initialServiceSlug={service} />
      </div>
    </section>
  );
}

export default function RequestAQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <Suspense fallback={<GlobalLoading />}>
      <QuotePageContent searchParams={searchParams} />
    </Suspense>
  );
}
