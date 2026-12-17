import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updated = await prisma.project.update({
      where: { id: Number(id) },
      data: {
        slug: body.slug ? String(body.slug).trim() : undefined,
        title: body.title ? String(body.title).trim() : undefined,
        category: body.category !== undefined ? String(body.category) : undefined,
        industry: body.industry !== undefined ? String(body.industry) : undefined,
        overview: body.overview !== undefined ? String(body.overview) : undefined,
        challenge: body.challenge !== undefined ? String(body.challenge) : undefined,
        solution: body.solution !== undefined ? String(body.solution) : undefined,
        highlights: Array.isArray(body.highlights) ? body.highlights : undefined,
        outcomes: Array.isArray(body.outcomes) ? body.outcomes : undefined,
        techStack: Array.isArray(body.techStack) ? body.techStack : undefined,
        screenshots: Array.isArray(body.screenshots) ? body.screenshots : undefined,
        productLink: body.productLink !== undefined ? String(body.productLink) : undefined,
        liveUrl: body.liveUrl !== undefined ? String(body.liveUrl) : undefined,
        isPubliclyApproved:
          body.isPubliclyApproved !== undefined ? Boolean(body.isPubliclyApproved) : undefined,
        isFeaturedOnHome:
          body.isFeaturedOnHome !== undefined ? Boolean(body.isFeaturedOnHome) : undefined,
        displayOrder:
          body.displayOrder !== undefined ? Number(body.displayOrder) : undefined,
        seoTitle: body.seoTitle !== undefined ? String(body.seoTitle) : undefined,
        seoDescription:
          body.seoDescription !== undefined ? String(body.seoDescription) : undefined,
      },
    });

    revalidateTag("projects");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to update project." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    const deleted = await prisma.project.delete({ where: { id: Number(id) } });

    revalidateTag("projects");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${deleted.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to delete project." },
      { status: 500 }
    );
  }
}
