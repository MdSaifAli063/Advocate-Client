import type { Metadata } from "next";
import { Navbar } from "@/src/components/Navbar";
import { FAQ } from "@/src/components/FAQ";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import { siteConfig } from "@/src/data/siteConfig";

export const metadata: Metadata = {
  title: `Frequently Asked Questions | ${siteConfig.firmName}`,
  description:
    "Answers to common client questions on High Court & Trial Court appearances, virtual consultations, property document verification, fee structure, and case tracking at RCM LAW CHAMBERS.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: `Frequently Asked Questions | ${siteConfig.firmName}`,
    description:
      "Key answers on legal consultations, document verification, and litigation procedure at RCM LAW CHAMBERS.",
    url: "/faq",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `FAQ — ${siteConfig.firmName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Frequently Asked Questions | ${siteConfig.firmName}`,
    description:
      "Key answers on legal consultations, document verification, and litigation procedure.",
    images: ["/og-image.png"],
  },
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main className="flex-1 pt-20">
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
