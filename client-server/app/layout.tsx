import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import { siteConfig } from "@/src/data/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL("https://advrajeshsharma.in"),
  title: `${siteConfig.name} | ${siteConfig.title}`,
  description: siteConfig.shortBio,
  keywords: [
    "Advocate Bengaluru",
    "High Court of Karnataka Lawyer",
    "Property Lawyer Bengaluru",
    "Criminal Lawyer Bengaluru",
    "Family Lawyer Bengaluru",
    "Civil Advocate Bengaluru",
    "Adv. Rajesh Kumar Sharma",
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
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#FAF8F5] text-[#111111] antialiased selection:bg-[#B08D57] selection:text-white min-h-screen flex flex-col font-sans-body">
        <Toaster position="top-right" richColors />
        {children}
      </body>
    </html>
  );
}
