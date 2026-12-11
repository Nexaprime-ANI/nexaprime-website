import { companyConfig } from "@/config/company";
import { getApprovedProducts } from "@/config/products";
import { servicesConfig } from "@/config/services";
import { industriesConfig } from "@/config/industries";
import { getApprovedPortfolio } from "@/config/portfolio";
import { insightsConfig } from "@/config/insights";

export default function sitemap() {
  const baseUrl = companyConfig.siteUrl;
  const now = new Date();

  const staticRoutes = [
    "/",
    "/about",
    "/products",
    "/services",
    "/industries",
    "/technologies",
    "/portfolio",
    "/insights",
    "/careers",
    "/careers/apply",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : 0.8,
  }));

  const productRoutes = getApprovedProducts().map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const serviceRoutes = servicesConfig.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const industryRoutes = industriesConfig.map((i) => ({
    url: `${baseUrl}/industries/${i.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const portfolioRoutes = getApprovedPortfolio().map((p) => ({
    url: `${baseUrl}/portfolio/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const insightRoutes = insightsConfig.map((post) => ({
    url: `${baseUrl}/insights/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...portfolioRoutes,
    ...insightRoutes,
  ];
}
