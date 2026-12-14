import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.rcmlawchambers.com";

  const publicRoutes = [
    "/",
    "/about",
    "/practice-areas",
    "/platform",
    "/articles",
    "/experience",
    "/faq",
    "/contact",
    "/track-enquiry",
    "/legal",
    "/llms.txt",
    "/llms-full.txt",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: publicRoutes,
        disallow: ["/admin", "/admin/", "/api/"],
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "Google-Extended",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot-Extended",
        ],
        allow: publicRoutes,
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
