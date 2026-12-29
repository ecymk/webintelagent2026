import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://amandamaley.webintelagent.com/sitemap.xml",
    host: "https://amandamaley.webintelagent.com",
  };
}
