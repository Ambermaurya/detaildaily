import { Suspense } from "react";
import GlobalLoading from "@/app/loading";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PortfolioGallerySection } from "@/components/sections/PortfolioGallerySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import {
  getApprovedFaqs,
  getBusinessSettings,
  getConfirmedServices,
  getGalleryProjects,
  getPublishedReviews,
} from "@/lib/supabase/queries";

async function HomeContent() {
  const [settings, services, projects, reviews, faqs] = await Promise.all([
    getBusinessSettings(),
    getConfirmedServices(),
    getGalleryProjects(),
    getPublishedReviews(),
    getApprovedFaqs(),
  ]);

  return (
    <>
      <HeroSection settings={settings} />
      <ServicesCarouselSection services={services} />
      <PortfolioGallerySection projects={projects} />
      <TestimonialsSection reviews={reviews} />
      <AboutSection settings={settings} />
      <ProcessSection />
      <FaqSection faqs={faqs} />
      <ContactSection settings={settings} />
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<GlobalLoading />}>
      <HomeContent />
    </Suspense>
  );
}
