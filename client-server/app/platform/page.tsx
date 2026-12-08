import type { Metadata } from "next";
import { Navbar } from "@/src/components/Navbar";
import { DigitalPracticeShowcase } from "@/src/components/DigitalPracticeShowcase";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import { siteConfig } from "@/src/data/siteConfig";

export const metadata: Metadata = {
  title: `Digital Law Practice Platform | ${siteConfig.firmName}`,
  description:
    "Client-centric digital legal platform capabilities, confidential consultation intake, and real-time case enquiry tracking at RCM LAW CHAMBERS.",
  alternates: {
    canonical: "/platform",
  },
  openGraph: {
    title: `Digital Law Practice Platform | ${siteConfig.firmName}`,
    description:
      "Digital legal consultation, statutory compliance, and real-time case progress tracking at RCM LAW CHAMBERS.",
    url: "/platform",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Digital Practice Platform — ${siteConfig.firmName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Digital Law Practice Platform | ${siteConfig.firmName}`,
    description:
      "Digital legal consultation, statutory compliance, and real-time case progress tracking.",
    images: ["/og-image.png"],
  },
};

export default function PlatformPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-20">
        <DigitalPracticeShowcase />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
