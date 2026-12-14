import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { siteConfig } from "@/src/data/siteConfig";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.rcmlawchambers.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${siteConfig.name} | ${siteConfig.firmName}`,
  description: siteConfig.shortBio,
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.webmanifest",
  keywords: [
    "RCM LAW CHAMBERS",
    "rcmlawchambers.com",
    "Adv. R. Chidananda Murthy",
    "Advocate Bengaluru",
    "High Court Advocate Karnataka",
    "KAT Advocate Bengaluru",
    "Civil and Criminal Lawyer Bengaluru",
    "Cheque Bounce NI Act 138 Advocate",
    "Cyber Crime and MVC Lawyer",
    "GST Income Tax Banking DRT Advocate",
    "Legal Opinion and Property Document Verification",
  ],
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.firmName,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.firmName}`,
    description: siteConfig.tagline,
    url: siteUrl,
    siteName: `${siteConfig.firmName} — ${siteConfig.name}`,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.firmName} — ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.firmName}`,
    description: siteConfig.tagline,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/rcm-crest.png?v=2", type: "image/png" },
      { url: "/rcm-crest.svg?v=2", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": `${siteUrl}/#organization`,
        "name": siteConfig.firmName,
        "alternateName": `${siteConfig.firmName} — ${siteConfig.name}`,
        "url": siteUrl,
        "logo": `${siteUrl}/rcm-crest.png`,
        "image": `${siteUrl}${siteConfig.heroImage}`,
        "description": siteConfig.shortBio,
        "telephone": siteConfig.contact.phone,
        "email": siteConfig.contact.email,
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "2nd Floor, Opp. Shrike Bus Stop, K.S. Town",
          "addressLocality": "Bengaluru",
          "addressRegion": "Karnataka",
          "postalCode": "560060",
          "addressCountry": "IN",
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 12.9279,
          "longitude": 77.4867,
        },
        "areaServed": [
          { "@type": "City", "name": "Bengaluru" },
          { "@type": "State", "name": "Karnataka" },
          { "@type": "Country", "name": "India" },
        ],
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            "opens": "10:00",
            "closes": "19:00",
          },
        ],
        "knowsLanguage": siteConfig.languages,
        "sameAs": [
          siteConfig.socials.youtube,
          siteConfig.socials.twitter,
          siteConfig.socials.instagram,
          siteConfig.socials.facebook,
          siteConfig.socials.linkedin,
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Legal Practice Areas",
          "itemListElement": siteConfig.practiceAreas.map((area) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": area.title,
              "description": area.description,
            },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#advocate`,
        "name": siteConfig.name,
        "jobTitle": "Advocate High Court & Founder",
        "hasCredential": siteConfig.qualification,
        "image": `${siteUrl}${siteConfig.heroImage}`,
        "url": siteUrl,
        "worksFor": { "@id": `${siteUrl}/#organization` },
        "knowsLanguage": siteConfig.languages,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        "url": siteUrl,
        "name": `${siteConfig.firmName} — ${siteConfig.name}`,
        "inLanguage": "en-IN",
        "publisher": { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`scroll-smooth ${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="bg-white text-neutral-900 antialiased selection:bg-black selection:text-white min-h-screen flex flex-col font-sans-body"
        suppressHydrationWarning
      >
        <Toaster position="top-right" richColors />
        {children}
      </body>
    </html>
  );
}
