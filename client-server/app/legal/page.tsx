import type { Metadata } from "next";
import { LegalPageContent } from "@/src/components/LegalPageContent";

export const metadata: Metadata = {
  title: "Legal Disclaimer, Privacy Policy & Terms | RCM LAW CHAMBERS",
  description:
    "Bar Council of India compliance disclaimer, privacy policy, terms of use, and client confidentiality standards for RCM LAW CHAMBERS (Adv. R. Chidananda Murthy).",
  alternates: {
    canonical: "/legal",
  },
  openGraph: {
    title: "Legal Disclaimer, Privacy Policy & Terms | RCM LAW CHAMBERS",
    description:
      "Bar Council of India compliance disclaimer, privacy policy, terms of use, and client confidentiality standards for RCM LAW CHAMBERS.",
    url: "/legal",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Legal Disclaimer, Privacy Policy & Terms | RCM LAW CHAMBERS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Legal Disclaimer, Privacy Policy & Terms | RCM LAW CHAMBERS",
    description:
      "Bar Council of India compliance disclaimer, privacy policy, terms of use, and client confidentiality standards for RCM LAW CHAMBERS.",
    images: ["/og-image.png"],
  },
};

export default function LegalPage() {
  return <LegalPageContent />;
}
