import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { companyConfig } from "@/config/company";
import { getApprovedProducts, getProductBySlug as getStaticProductBySlug } from "@/config/products";
import { getApprovedPortfolio, getPortfolioBySlug as getStaticPortfolioBySlug } from "@/config/portfolio";
import { insightsConfig, getInsightBySlug as getStaticInsightBySlug } from "@/config/insights";
import { careersConfig } from "@/config/careers";

export const getDynamicCompanySettings = unstable_cache(
  async () => {
    try {
      const row = await prisma.siteSettings.findUnique({
        where: { key: "default" },
      });
      if (!row) return companyConfig;

      return {
        ...companyConfig,
        tagline: row.tagline || companyConfig.tagline,
        heroHeadline: row.heroHeadline || companyConfig.heroHeadline,
        heroSupporting: row.heroSupporting || companyConfig.heroSupporting,
        vision: row.vision || companyConfig.vision,
        mission: row.mission || companyConfig.mission,
        location: {
          ...companyConfig.location,
          addressLine: row.addressLine || companyConfig.location.addressLine,
          isExactAddressPublic: row.isExactAddressPublic,
        },
        contact: {
          ...companyConfig.contact,
          email: row.email || companyConfig.contact.email,
          careersEmail: row.careersEmail || companyConfig.contact.careersEmail,
          phone: row.phone || "",
          isPhonePublic: row.isPhonePublic,
          workingHours: row.workingHours || companyConfig.contact.workingHours,
          responseSla: row.responseSla || companyConfig.contact.responseSla,
        },
        social: Array.isArray(row.socialLinks) ? row.socialLinks : companyConfig.social,
      };
    } catch {
      return companyConfig;
    }
  },
  ["company-settings"],
  { tags: ["company"], revalidate: 60 }
);

export const getDynamicApprovedProducts = unstable_cache(
  async () => {
    try {
      const rows = await prisma.product.findMany({
        where: { isPubliclyApproved: true },
        orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
      });
      if (!rows || rows.length === 0) return getApprovedProducts();

      return rows.map((r) => ({
        id: r.slug,
        slug: r.slug,
        name: r.name,
        category: r.category,
        tagline: r.tagline,
        shortDescription: r.shortDescription,
        fullDescription: r.fullDescription,
        isPubliclyApproved: r.isPubliclyApproved,
        statusLabel: r.statusLabel,
        availabilityNote: r.availabilityNote,
        platforms: Array.isArray(r.platforms) ? r.platforms : [],
        audience: Array.isArray(r.audience) ? r.audience : [],
        capabilities: Array.isArray(r.capabilities) ? r.capabilities : [],
        techStack: Array.isArray(r.techStack) ? r.techStack : [],
        screenshots: Array.isArray(r.screenshots) ? r.screenshots : [],
        seo: {
          title: r.seoTitle || r.name,
          description: r.seoDescription || r.shortDescription,
        },
      }));
    } catch {
      return getApprovedProducts();
    }
  },
  ["approved-products"],
  { tags: ["products"], revalidate: 60 }
);

export async function getDynamicProductBySlug(slug) {
  try {
    const r = await prisma.product.findFirst({
      where: { slug, isPubliclyApproved: true },
    });
    if (!r) return getStaticProductBySlug(slug);
    return {
      id: r.slug,
      slug: r.slug,
      name: r.name,
      category: r.category,
      tagline: r.tagline,
      shortDescription: r.shortDescription,
      fullDescription: r.fullDescription,
      isPubliclyApproved: r.isPubliclyApproved,
      statusLabel: r.statusLabel,
      availabilityNote: r.availabilityNote,
      platforms: Array.isArray(r.platforms) ? r.platforms : [],
      audience: Array.isArray(r.audience) ? r.audience : [],
      capabilities: Array.isArray(r.capabilities) ? r.capabilities : [],
      techStack: Array.isArray(r.techStack) ? r.techStack : [],
      screenshots: Array.isArray(r.screenshots) ? r.screenshots : [],
      seo: {
        title: r.seoTitle || r.name,
        description: r.seoDescription || r.shortDescription,
      },
    };
  } catch {
    return getStaticProductBySlug(slug);
  }
}

export const getDynamicApprovedProjects = unstable_cache(
  async () => {
    try {
      const rows = await prisma.project.findMany({
        where: { isPubliclyApproved: true },
        orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
      });
      if (!rows || rows.length === 0) return getApprovedPortfolio();

      return rows.map((r) => ({
        slug: r.slug,
        title: r.title,
        category: r.category,
        industry: r.industry,
        isPubliclyApproved: r.isPubliclyApproved,
        isFeaturedOnHome: r.isFeaturedOnHome,
        overview: r.overview,
        challenge: r.challenge,
        solution: r.solution,
        highlights: Array.isArray(r.highlights) ? r.highlights : [],
        outcomes: Array.isArray(r.outcomes) ? r.outcomes : [],
        techStack: Array.isArray(r.techStack) ? r.techStack : [],
        screenshots: Array.isArray(r.screenshots) ? r.screenshots : [],
        productLink: r.productLink || "",
        liveUrl: r.liveUrl || "",
      }));
    } catch {
      return getApprovedPortfolio();
    }
  },
  ["approved-projects"],
  { tags: ["projects"], revalidate: 60 }
);

export async function getDynamicProjectBySlug(slug) {
  try {
    const r = await prisma.project.findFirst({
      where: { slug, isPubliclyApproved: true },
    });
    if (!r) return getStaticPortfolioBySlug(slug);
    return {
      slug: r.slug,
      title: r.title,
      category: r.category,
      industry: r.industry,
      isPubliclyApproved: r.isPubliclyApproved,
      overview: r.overview,
      challenge: r.challenge,
      solution: r.solution,
      highlights: Array.isArray(r.highlights) ? r.highlights : [],
      outcomes: Array.isArray(r.outcomes) ? r.outcomes : [],
      techStack: Array.isArray(r.techStack) ? r.techStack : [],
      screenshots: Array.isArray(r.screenshots) ? r.screenshots : [],
      productLink: r.productLink || "",
      liveUrl: r.liveUrl || "",
      seoTitle: r.seoTitle,
      seoDescription: r.seoDescription,
    };
  } catch {
    return getStaticPortfolioBySlug(slug);
  }
}

export const getDynamicPublishedJobs = unstable_cache(
  async () => {
    try {
      const rows = await prisma.jobOpening.findMany({
        where: { isPublished: true },
        orderBy: { createdAt: "desc" },
      });
      return rows;
    } catch {
      return careersConfig.openRoles;
    }
  },
  ["published-jobs"],
  { tags: ["careers"], revalidate: 60 }
);

export const getDynamicInsights = unstable_cache(
  async () => {
    try {
      const rows = await prisma.insightArticle.findMany({
        where: { isPublished: true },
        orderBy: { publishedAt: "desc" },
      });
      if (!rows || rows.length === 0) return insightsConfig;

      return rows.map((r) => ({
        slug: r.slug,
        title: r.title,
        category: r.category,
        readTime: r.readTime,
        publishedAt: r.publishedAt,
        excerpt: r.excerpt,
        content: Array.isArray(r.content) ? r.content : [],
      }));
    } catch {
      return insightsConfig;
    }
  },
  ["published-insights"],
  { tags: ["insights"], revalidate: 60 }
);

export async function getDynamicInsightBySlug(slug) {
  try {
    const r = await prisma.insightArticle.findFirst({
      where: { slug, isPublished: true },
    });
    if (!r) return getStaticInsightBySlug(slug);
    return {
      slug: r.slug,
      title: r.title,
      category: r.category,
      readTime: r.readTime,
      publishedAt: r.publishedAt,
      excerpt: r.excerpt,
      content: Array.isArray(r.content) ? r.content : [],
    };
  } catch {
    return getStaticInsightBySlug(slug);
  }
}
