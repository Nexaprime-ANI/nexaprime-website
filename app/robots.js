import { companyConfig } from "@/config/company";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${companyConfig.siteUrl}/sitemap.xml`,
  };
}
