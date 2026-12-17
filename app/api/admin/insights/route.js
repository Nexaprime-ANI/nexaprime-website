import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { insightsConfig } from "@/config/insights";

function toSlug(val) {
  return String(val || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  try {
    const items = await prisma.insightArticle.findMany({
      orderBy: { publishedAt: "desc" },
    });
    return NextResponse.json({ ok: true, items });
  } catch {
    const demoItems = insightsConfig.map((p, idx) => ({
      id: idx + 1,
      ...p,
      isPublished: true,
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
        { error: "Title and slug are required." },
        { status: 400 }
      );
    }

    const content = Array.isArray(body.content)
      ? body.content
      : String(body.content || "")
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);

    const created = await prisma.insightArticle.create({
      data: {
        slug,
        title,
        category: String(body.category || "Product Engineering"),
        readTime: String(body.readTime || "5 min read"),
        publishedAt:
          String(body.publishedAt || "").trim() ||
          new Date().toISOString().slice(0, 10),
        excerpt: String(body.excerpt || ""),
        content,
        isPublished: body.isPublished !== undefined ? Boolean(body.isPublished) : true,
      },
    });

    revalidateTag("insights");
    revalidatePath("/insights");
    revalidatePath(`/insights/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, item: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to create article." },
      { status: 500 }
    );
  }
}
