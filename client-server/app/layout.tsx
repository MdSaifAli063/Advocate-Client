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

export const metadata: Metadata = {
  metadataBase: new URL("https://advrajeshkumar.in"),
  title: `${siteConfig.name} | ${siteConfig.title}`,
  description: siteConfig.shortBio,
  keywords: [
    "Advocate Bengaluru",
    "High Court of Karnataka Lawyer",
    "Property Lawyer Bengaluru",
    "Criminal Lawyer Bengaluru",
    "Family Lawyer Bengaluru",
    "Civil Advocate Bengaluru",
    "Adv. Rajesh Kumar",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} - ${siteConfig.title}`,
    description: siteConfig.tagline,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: siteConfig.heroImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Advocate Bengaluru`,
    description: siteConfig.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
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
    "name": siteConfig.name,
    "description": siteConfig.shortBio,
    "telephone": siteConfig.contact.phone,
    "email": siteConfig.contact.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Chamber No. 12, 2nd Floor, Law Chambers, MG Road",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "560001",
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
        className="bg-[#FAF8F5] text-[#111111] antialiased selection:bg-[#B08D57] selection:text-white min-h-screen flex flex-col font-sans-body"
        suppressHydrationWarning
      >
        <Toaster position="top-right" richColors />
        {children}
      </body>
    </html>
  );
}
