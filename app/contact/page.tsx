import type { Metadata } from "next";
import { Suspense } from "react";
import GlobalLoading from "@/app/loading";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  getApprovedFaqs,
  getBusinessSettings,
} from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Contact DetailDaily in Telford, United Kingdom. Find directions, Instagram updates, and request a detailing quote.",
  alternates: { canonical: "/contact" },
};

async function ContactContent() {
  const [settings, faqs] = await Promise.all([
    getBusinessSettings(),
    getApprovedFaqs(),
  ]);

  return (
    <>
      <section className="w-full bg-[#080808] pt-16 pb-10 lg:pt-24 lg:pb-12 border-b border-[#1A1A1A]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <SectionHeader
            as="h1"
            eyebrow="CONTACT DETAILDAILY"
            title="GET IN TOUCH IN TELFORD."
            description="Reach out via our quote request form or follow our studio projects on Instagram."
          />
        </div>
      </section>

      <ContactSection settings={settings} />
      <FaqSection faqs={faqs} />
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<GlobalLoading />}>
      <ContactContent />
    </Suspense>
  );
}
