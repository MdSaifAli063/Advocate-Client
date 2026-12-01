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
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://rcmlawchambers.in");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${siteConfig.name} | ${siteConfig.firmName}`,
  description: siteConfig.shortBio,
  keywords: [
    "RCM LAW CHAMBERS",
    "Adv. R. Chidananda Murthy",
    "High Court Advocate",
    "KAT Advocate",
    "Civil and Criminal Lawyer",
    "Cheque Bounce NI Act Advocate",
    "Cyber Crime and MVC Lawyer",
    "GST Income Tax Banking Advocate",
    "Legal Opinion and Document Verification",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.firmName}`,
    description: siteConfig.tagline,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: siteConfig.heroImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - ${siteConfig.firmName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.firmName}`,
    description: siteConfig.tagline,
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
    "@type": "LegalService",
    "name": `${siteConfig.firmName} — ${siteConfig.name}`,
    "description": siteConfig.shortBio,
    "telephone": siteConfig.contact.phone,
    "email": siteConfig.contact.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2nd Floor, Opp. Shrike Bus Stop, K.S. Town",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "560060",
      "addressCountry": "IN",
    },
    "openingHours": "Mo-Sa 10:00-19:00",
    "priceRange": "$$",
    "knowsLanguage": siteConfig.languages,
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
