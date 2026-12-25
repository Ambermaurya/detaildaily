import { cacheLife, cacheTag } from "next/cache";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import {
  getBusinessSettings,
  getConfirmedServices,
} from "@/lib/supabase/queries";

export async function SiteHeader() {
  "use cache";
  cacheLife("hours");
  cacheTag("services");

  const services = await getConfirmedServices();
  return <Header services={services} />;
}

export async function SiteFooter() {
  "use cache";
  cacheLife("hours");
  cacheTag("settings", "services");

  const [settings, services] = await Promise.all([
    getBusinessSettings(),
    getConfirmedServices(),
  ]);
  return <Footer settings={settings} services={services} />;
}

export function HeaderFallback() {
  return (
    <div className="h-[76px] w-full border-b border-[#1A1A1A] bg-[#080808]" />
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<HeaderFallback />}>
        <SiteHeader />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Suspense fallback={<div className="h-64 bg-[#080808]" />}>
        <SiteFooter />
      </Suspense>
    </>
  );
}
