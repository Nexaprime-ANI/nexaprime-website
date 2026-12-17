import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const content =
      body.content === undefined
        ? undefined
        : Array.isArray(body.content)
        ? body.content
        : String(body.content)
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean);

    const updated = await prisma.insightArticle.update({
      where: { id: Number(id) },
      data: {
        slug: body.slug ? String(body.slug).trim() : undefined,
        title: body.title ? String(body.title).trim() : undefined,
        category: body.category !== undefined ? String(body.category) : undefined,
        readTime: body.readTime !== undefined ? String(body.readTime) : undefined,
        publishedAt:
          body.publishedAt !== undefined ? String(body.publishedAt) : undefined,
        excerpt: body.excerpt !== undefined ? String(body.excerpt) : undefined,
        content,
        isPublished:
          body.isPublished !== undefined ? Boolean(body.isPublished) : undefined,
      },
    });

    revalidateTag("insights");
    revalidatePath("/insights");
    revalidatePath(`/insights/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to update article." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    const deleted = await prisma.insightArticle.delete({ where: { id: Number(id) } });

    revalidateTag("insights");
    revalidatePath("/insights");
    revalidatePath(`/insights/${deleted.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to delete article." },
      { status: 500 }
    );
  }
}
