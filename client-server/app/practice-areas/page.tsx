import type { Metadata } from "next";
import { Navbar } from "@/src/components/Navbar";
import { PracticeAreas } from "@/src/components/PracticeAreas";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import { siteConfig } from "@/src/data/siteConfig";

export const metadata: Metadata = {
  title: `Practice Areas & Legal Services | ${siteConfig.firmName}`,
  description:
    "16 specialized legal domains including Civil, Criminal, NI Act Sec. 138 Cheque Bounce, Consumer, Commercial, Administrative (KAT), Labour, Family, Cyber Crime, MVC, Legal Opinion, Document Verification, GST/Tax, Banking, and High Court litigation.",
  alternates: {
    canonical: "/practice-areas",
  },
  openGraph: {
    title: `Practice Areas & Legal Services | ${siteConfig.firmName}`,
    description:
      "Comprehensive legal representation across Trial Courts, Tribunals, KAT, and the High Court.",
    url: "/practice-areas",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Practice Areas — ${siteConfig.firmName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Practice Areas & Legal Services | ${siteConfig.firmName}`,
    description:
      "Comprehensive legal representation across Trial Courts, Tribunals, KAT, and the High Court.",
    images: ["/og-image.png"],
  },
};

export default function PracticeAreasPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-20">
        <PracticeAreas />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
