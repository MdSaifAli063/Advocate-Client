import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "RCM LAW CHAMBERS — Adv. R. Chidananda Murthy",
    short_name: "RCM Law Chambers",
    description:
      "Advocates & Legal Consultants practicing across all Trial Courts, Tribunals, KAT, and the High Court in Bengaluru.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    lang: "en-IN",
    background_color: "#FFFFFF",
    theme_color: "#0A0A0A",
    categories: ["legal", "business"],
    icons: [
      {
        src: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/rcm-crest.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
