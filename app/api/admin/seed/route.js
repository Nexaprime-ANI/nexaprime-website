import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { companyConfig } from "@/config/company";
import { productsConfig } from "@/config/products";
import { portfolioConfig } from "@/config/portfolio";
import { insightsConfig } from "@/config/insights";

export async function POST() {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || "admin@nexaprime.in";
    const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe@123";
    const passwordHash = await bcrypt.hash(adminPassword, 10);

    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: {},
      create: {
        email: adminEmail,
        name: "NexaPrime Super Admin",
        passwordHash,
        role: "SUPER_ADMIN",
      },
    });

    await prisma.siteSettings.upsert({
      where: { key: "default" },
      update: {},
      create: {
        key: "default",
        tagline: companyConfig.tagline,
        heroHeadline: companyConfig.heroHeadline,
        heroSupporting: companyConfig.heroSupporting,
        email: companyConfig.contact.email,
        careersEmail: companyConfig.contact.careersEmail,
        phone: companyConfig.contact.phone || "",
        isPhonePublic: companyConfig.contact.isPhonePublic,
        addressLine: companyConfig.location.addressLine,
        isExactAddressPublic: companyConfig.location.isExactAddressPublic,
        workingHours: companyConfig.contact.workingHours,
        responseSla: companyConfig.contact.responseSla,
        vision: companyConfig.vision,
        mission: companyConfig.mission,
        socialLinks: companyConfig.social,
      },
    });

    for (let i = 0; i < productsConfig.length; i++) {
      const p = productsConfig[i];
      await prisma.product.upsert({
        where: { slug: p.slug },
        update: {},
        create: {
          slug: p.slug,
          name: p.name,
          category: p.category,
          tagline: p.tagline,
          shortDescription: p.shortDescription,
          fullDescription: p.fullDescription,
          statusLabel: p.statusLabel,
          availabilityNote: p.availabilityNote,
          isPubliclyApproved: p.isPubliclyApproved,
          displayOrder: i,
          platforms: p.platforms,
          audience: p.audience,
          capabilities: p.capabilities,
          techStack: p.techStack,
          screenshots: [],
          seoTitle: p.seo?.title || p.name,
          seoDescription: p.seo?.description || p.shortDescription,
        },
      });
    }

    for (let i = 0; i < portfolioConfig.length; i++) {
      const proj = portfolioConfig[i];
      await prisma.project.upsert({
        where: { slug: proj.slug },
        update: {},
        create: {
          slug: proj.slug,
          title: proj.title,
          category: proj.category,
          industry: proj.industry,
          overview: proj.overview,
          challenge: proj.challenge,
          solution: proj.solution,
          highlights: proj.highlights,
          outcomes: proj.outcomes || [],
          techStack: proj.techStack,
          screenshots: [],
          productLink: proj.productLink || "",
          liveUrl: "",
          isPubliclyApproved: proj.isPubliclyApproved,
          isFeaturedOnHome: true,
          displayOrder: i,
          seoTitle: `${proj.title} | NexaPrime Pvt. Ltd.`,
          seoDescription: proj.overview,
        },
      });
    }

    for (const post of insightsConfig) {
      await prisma.insightArticle.upsert({
        where: { slug: post.slug },
        update: {},
        create: {
          slug: post.slug,
          title: post.title,
          category: post.category,
          readTime: post.readTime,
          publishedAt: post.publishedAt,
          excerpt: post.excerpt,
          content: post.content,
          isPublished: true,
        },
      });
    }

    revalidateTag("company");
    revalidateTag("products");
    revalidateTag("projects");
    revalidateTag("insights");
    revalidatePath("/");

    return NextResponse.json({
      ok: true,
      message: "Database seeded from default NexaPrime configs.",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to seed MySQL database." },
      { status: 500 }
    );
  }
}
