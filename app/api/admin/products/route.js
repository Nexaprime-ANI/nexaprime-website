import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { productsConfig } from "@/config/products";

function toSlug(val) {
  return String(val || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  try {
    const items = await prisma.product.findMany({
      orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
    });
    return NextResponse.json({ ok: true, items });
  } catch {
    const demoItems = productsConfig.map((p, idx) => ({
      id: idx + 1,
      slug: p.slug,
      name: p.name,
      category: p.category,
      tagline: p.tagline,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      statusLabel: p.statusLabel,
      availabilityNote: p.availabilityNote,
      isPubliclyApproved: p.isPubliclyApproved,
      displayOrder: idx,
      platforms: p.platforms,
      audience: p.audience,
      capabilities: p.capabilities,
      techStack: p.techStack,
      screenshots: [],
      seoTitle: p.seo?.title || p.name,
      seoDescription: p.seo?.description || p.shortDescription,
    }));
    return NextResponse.json({ ok: true, demoMode: true, items: demoItems });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const slug = toSlug(body.slug || name);
    if (!name || !slug) {
      return NextResponse.json(
        { error: "Product name and slug are required." },
        { status: 400 }
      );
    }

    const created = await prisma.product.create({
      data: {
        slug,
        name,
        category: String(body.category || "Software Product"),
        tagline: String(body.tagline || ""),
        shortDescription: String(body.shortDescription || ""),
        fullDescription: String(body.fullDescription || ""),
        statusLabel: String(body.statusLabel || "In Development"),
        availabilityNote: String(body.availabilityNote || ""),
        isPubliclyApproved: Boolean(body.isPubliclyApproved),
        displayOrder: Number(body.displayOrder || 0),
        platforms: Array.isArray(body.platforms) ? body.platforms : [],
        audience: Array.isArray(body.audience) ? body.audience : [],
        capabilities: Array.isArray(body.capabilities) ? body.capabilities : [],
        techStack: Array.isArray(body.techStack) ? body.techStack : [],
        screenshots: Array.isArray(body.screenshots) ? body.screenshots : [],
        seoTitle: String(body.seoTitle || `${name} | NexaPrime Pvt. Ltd.`),
        seoDescription: String(body.seoDescription || body.shortDescription || ""),
      },
    });

    revalidateTag("products");
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, item: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to create product." },
      { status: 500 }
    );
  }
}
