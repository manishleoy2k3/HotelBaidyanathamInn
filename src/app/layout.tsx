import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { hotelConfig } from "@/config/hotel";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(hotelConfig.siteUrl),
  icons: {
    icon: hotelConfig.branding.logo,
    apple: hotelConfig.branding.logo,
  },
  title: {
    default: `${hotelConfig.name} | ${hotelConfig.city}, ${hotelConfig.state}`,
    template: `%s | ${hotelConfig.name}`,
  },
  description: `${hotelConfig.tagline} ${hotelConfig.heroDescription}`,
  keywords: [
    "Hotel Baidyanatham Inn",
    "Hotel in Deoghar",
    "Jalsar Road Deoghar hotel",
    "Family hotel Deoghar Jharkhand",
    "Sai Shivam The Flavour Hub",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: hotelConfig.siteUrl,
    siteName: hotelConfig.name,
    title: `${hotelConfig.name} | ${hotelConfig.shortTagline}`,
    description: hotelConfig.heroDescription,
    images: [
      {
        url: hotelConfig.branding.heroImage,
        width: 1200,
        height: 800,
        alt: `${hotelConfig.name} Reception`,
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotelConfig.name,
    description: hotelConfig.heroDescription,
    telephone: hotelConfig.receptionPhone,
    url: hotelConfig.siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jalsar Road",
      addressLocality: hotelConfig.city,
      addressRegion: hotelConfig.state,
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-ivory text-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
