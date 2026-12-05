import type { Metadata } from "next";
import { AdminPortal } from "@/src/components/admin/AdminPortal";
import { siteConfig } from "@/src/data/siteConfig";

export const metadata: Metadata = {
  title: `Chambers Admin Console | ${siteConfig.firmName}`,
  description: `Private practice administration console for ${siteConfig.name} (${siteConfig.firmName}).`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminPortal />;
}
