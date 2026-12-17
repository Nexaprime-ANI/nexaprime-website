import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { portfolioConfig } from "@/config/portfolio";

function toSlug(val) {
  return String(val || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  try {
    const items = await prisma.project.findMany({
      orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
    });
    return NextResponse.json({ ok: true, items });
  } catch {
    const demoItems = portfolioConfig.map((p, idx) => ({
      id: idx + 1,
      slug: p.slug,
      title: p.title,
      category: p.category,
      industry: p.industry,
      overview: p.overview,
      challenge: p.challenge,
      solution: p.solution,
      highlights: p.highlights,
      outcomes: p.outcomes || [],
      techStack: p.techStack,
      screenshots: [],
      productLink: p.productLink || "",
      liveUrl: "",
      isPubliclyApproved: p.isPubliclyApproved,
      isFeaturedOnHome: true,
      displayOrder: idx,
      seoTitle: `${p.title} | NexaPrime Pvt. Ltd.`,
      seoDescription: p.overview,
    }));
    return NextResponse.json({ ok: true, demoMode: true, items: demoItems });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    const slug = toSlug(body.slug || title);
    if (!title || !slug) {
      return NextResponse.json(
        { error: "Project title and slug are required." },
        { status: 400 }
      );
    }

    const created = await prisma.project.create({
      data: {
        slug,
        title,
        category: String(body.category || "Digital Platforms"),
        industry: String(body.industry || "Business Solutions"),
        overview: String(body.overview || ""),
        challenge: String(body.challenge || ""),
        solution: String(body.solution || ""),
        highlights: Array.isArray(body.highlights) ? body.highlights : [],
        outcomes: Array.isArray(body.outcomes) ? body.outcomes : [],
        techStack: Array.isArray(body.techStack) ? body.techStack : [],
        screenshots: Array.isArray(body.screenshots) ? body.screenshots : [],
        productLink: String(body.productLink || ""),
        liveUrl: String(body.liveUrl || ""),
        isPubliclyApproved: Boolean(body.isPubliclyApproved),
        isFeaturedOnHome: Boolean(body.isFeaturedOnHome),
        displayOrder: Number(body.displayOrder || 0),
        seoTitle: String(body.seoTitle || `${title} | NexaPrime Pvt. Ltd.`),
        seoDescription: String(body.seoDescription || body.overview || ""),
      },
    });

    revalidateTag("projects");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, item: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to create project." },
      { status: 500 }
    );
  }
}
