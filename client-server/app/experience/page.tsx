import type { Metadata } from "next";
import { Navbar } from "@/src/components/Navbar";
import { Experience } from "@/src/components/Experience";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import { siteConfig } from "@/src/data/siteConfig";

export const metadata: Metadata = {
  title: `Experience & Academic Credentials | ${siteConfig.firmName}`,
  description: `Career timeline, Bar enrollment, High Court & KAT advocacy experience, and academic credentials of ${siteConfig.name} (${siteConfig.qualification}).`,
  alternates: {
    canonical: "/experience",
  },
  openGraph: {
    title: `Experience & Academic Credentials | ${siteConfig.firmName}`,
    description: `Legal experience and academic background of ${siteConfig.name} at ${siteConfig.firmName}.`,
    url: "/experience",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Experience — ${siteConfig.firmName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Experience & Academic Credentials | ${siteConfig.firmName}`,
    description: `Legal experience and academic background of ${siteConfig.name}.`,
    images: ["/og-image.png"],
  },
};

export default function ExperiencePage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-20">
        <Experience />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
