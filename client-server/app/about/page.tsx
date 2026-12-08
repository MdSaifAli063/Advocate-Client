import type { Metadata } from "next";
import { Navbar } from "@/src/components/Navbar";
import { About } from "@/src/components/About";
import { WhyChooseMe } from "@/src/components/WhyChooseMe";
import { Testimonials } from "@/src/components/Testimonials";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import { siteConfig } from "@/src/data/siteConfig";

export const metadata: Metadata = {
  title: `About ${siteConfig.name} | ${siteConfig.firmName}`,
  description: `Profile, High Court & KAT advocacy background, chamber standards, and client perspectives of ${siteConfig.name} (${siteConfig.qualification}), ${siteConfig.firmName}.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About ${siteConfig.name} | ${siteConfig.firmName}`,
    description: siteConfig.shortBio,
    url: "/about",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.firmName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${siteConfig.name} | ${siteConfig.firmName}`,
    description: siteConfig.shortBio,
    images: ["/og-image.png"],
  },
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-20">
        <About />
        <WhyChooseMe />
        <Testimonials />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
