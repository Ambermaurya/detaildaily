import type { Metadata } from "next";
import { Great_Vibes, Inter, Sora } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { DEFAULT_BUSINESS_SETTINGS } from "@/lib/data/defaults";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://detaildaily.co.uk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DetailDaily | Automotive Detailing & Advanced Valeting in Telford",
    template: "%s | DetailDaily Telford",
  },
  description:
    "Professional automotive detailing and advanced valeting in Telford, United Kingdom. Exceptional attention to detail, quality finishes, and dedicated vehicle care.",
  keywords: [
    "car detailing Telford",
    "automotive detailing Telford",
    "advanced valeting Telford",
    "ceramic protection Telford",
    "DetailDaily",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "DetailDaily",
    title: "DetailDaily | Automotive Detailing & Advanced Valeting in Telford",
    description:
      "Professional automotive detailing and advanced valeting in Telford, United Kingdom.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DetailDaily | Automotive Detailing in Telford",
    description:
      "Professional automotive detailing and advanced valeting in Telford, United Kingdom.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: DEFAULT_BUSINESS_SETTINGS.business_name,
    description:
      "Automotive detailing and advanced valeting in Telford, United Kingdom.",
    url: siteUrl,
    sameAs: [DEFAULT_BUSINESS_SETTINGS.instagram_url],
    address: {
      "@type": "PostalAddress",
      addressLocality: DEFAULT_BUSINESS_SETTINGS.city,
      addressCountry: "GB",
    },
    areaServed: {
      "@type": "City",
      name: "Telford",
    },
  };

  return (
    <html
      lang="en-GB"
      className={`${sora.variable} ${inter.variable} ${greatVibes.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#080808] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
