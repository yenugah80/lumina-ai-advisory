import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/ui/CookieConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Lumina AI Advisory | Illuminate the Path Forward",
  description: "Vendor-neutral AI strategy for mid-market and enterprise leaders. We help organizations make smarter AI decisions with clarity, confidence, and strategic purpose.",
  keywords: ["AI Advisory", "AI Strategy", "AI Consulting", "Vendor Neutral", "Enterprise AI", "AI Transformation"],
  authors: [{ name: "Lumina AI Advisory" }],
  creator: "Lumina AI Advisory",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://lumina-ai.com"),
  openGraph: {
    title: "Lumina AI Advisory | Illuminate the Path Forward",
    description: "Vendor-neutral AI strategy for mid-market and enterprise leaders who want clarity, not confusion.",
    type: "website",
    siteName: "Lumina AI Advisory",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumina AI Advisory | Illuminate the Path Forward",
    description: "Vendor-neutral AI strategy for mid-market and enterprise leaders who want clarity, not confusion.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Structured data for SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Lumina AI Advisory",
  description: "Vendor-neutral AI strategy consulting for mid-market and enterprise organizations.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lumina-ai.com",
  logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://lumina-ai.com"}/logo.png`,
  priceRange: "$$$$",
  serviceType: ["AI Strategy Consulting", "AI Advisory", "Technology Consulting"],
  areaServed: {
    "@type": "Place",
    name: "Worldwide"
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI Advisory Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Strategy Development"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Vendor Evaluation"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Governance Consulting"
        }
      }
    ]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#030014] text-white`}
      >
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
