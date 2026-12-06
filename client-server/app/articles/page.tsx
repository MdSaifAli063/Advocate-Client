import type { Metadata } from "next";
import { ArticlesPageContent } from "@/src/components/ArticlesPageContent";
import { siteConfig } from "@/src/data/siteConfig";

export const metadata: Metadata = {
  title: `Legal Articles & Practice Guides | ${siteConfig.firmName}`,
  description:
    "Authoritative statutory analysis, court procedural walkthroughs, GST/Income Tax, Cyber Crime, KAT, and litigation insights authored by Adv. R. Chidananda Murthy of RCM LAW CHAMBERS.",
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    title: `Legal Articles & Case Briefings | ${siteConfig.firmName}`,
    description:
      "Statutory analysis, procedural walkthroughs, and legal opinions authored by Adv. R. Chidananda Murthy (RCM LAW CHAMBERS).",
    url: "/articles",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Legal Articles & Practice Guides — ${siteConfig.firmName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Legal Articles & Practice Guides | ${siteConfig.firmName}`,
    description:
      "Statutory analysis, procedural walkthroughs, and legal opinions authored by Adv. R. Chidananda Murthy.",
    images: ["/og-image.png"],
  },
};

export default function ArticlesPage() {
  return <ArticlesPageContent />;
}
