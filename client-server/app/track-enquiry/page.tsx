import type { Metadata } from "next";
import { CaseTrackingContent } from "@/src/components/CaseTrackingContent";
import { siteConfig } from "@/src/data/siteConfig";

export const metadata: Metadata = {
  title: `Case Enquiry Tracking & Procedural Docket | ${siteConfig.firmName}`,
  description:
    "Real-time procedural tracking, Trial Court, Tribunal, KAT & High Court listing updates, statutory notice logs, and document verification status at RCM LAW CHAMBERS (Adv. R. Chidananda Murthy).",
  alternates: {
    canonical: "/track-enquiry",
  },
  openGraph: {
    title: `Case Enquiry Tracking & Procedural Docket | ${siteConfig.firmName}`,
    description:
      "Inspect real-time case procedural milestones, court listing dates, and verified documents at RCM LAW CHAMBERS.",
    url: "/track-enquiry",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Case Enquiry Tracking — ${siteConfig.firmName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Case Enquiry Tracking & Procedural Docket | ${siteConfig.firmName}`,
    description:
      "Inspect real-time case procedural milestones, court listing dates, and verified documents at RCM LAW CHAMBERS.",
    images: ["/og-image.png"],
  },
};

export default function TrackEnquiryPage() {
  return <CaseTrackingContent />;
}
