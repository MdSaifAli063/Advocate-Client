import type { Metadata } from "next";
import { Navbar } from "@/src/components/Navbar";
import { ContactSection } from "@/src/components/ContactSection";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import { siteConfig } from "@/src/data/siteConfig";

export const metadata: Metadata = {
  title: `Book Consultation & Contact Chambers | ${siteConfig.firmName}`,
  description: `Schedule an in-person or encrypted virtual legal consultation with ${siteConfig.name} at ${siteConfig.firmName}, ${siteConfig.contact.address}. Phone: ${siteConfig.contact.phone}.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Book Consultation & Contact | ${siteConfig.firmName}`,
    description: `Book an appointment with ${siteConfig.name} at K.S. Town, Bengaluru or schedule a virtual consultation.`,
    url: "/contact",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Contact — ${siteConfig.firmName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Book Consultation & Contact | ${siteConfig.firmName}`,
    description: `Schedule an in-person or virtual legal consultation at ${siteConfig.firmName}.`,
    images: ["/og-image.png"],
  },
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-20">
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
