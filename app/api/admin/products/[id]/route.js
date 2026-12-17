import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updated = await prisma.product.update({
      where: { id: Number(id) },
      data: {
        slug: body.slug ? String(body.slug).trim() : undefined,
        name: body.name ? String(body.name).trim() : undefined,
        category: body.category !== undefined ? String(body.category) : undefined,
        tagline: body.tagline !== undefined ? String(body.tagline) : undefined,
        shortDescription:
          body.shortDescription !== undefined ? String(body.shortDescription) : undefined,
        fullDescription:
          body.fullDescription !== undefined ? String(body.fullDescription) : undefined,
        statusLabel: body.statusLabel !== undefined ? String(body.statusLabel) : undefined,
        availabilityNote:
          body.availabilityNote !== undefined ? String(body.availabilityNote) : undefined,
        isPubliclyApproved:
          body.isPubliclyApproved !== undefined ? Boolean(body.isPubliclyApproved) : undefined,
        displayOrder:
          body.displayOrder !== undefined ? Number(body.displayOrder) : undefined,
        platforms: Array.isArray(body.platforms) ? body.platforms : undefined,
        audience: Array.isArray(body.audience) ? body.audience : undefined,
        capabilities: Array.isArray(body.capabilities) ? body.capabilities : undefined,
        techStack: Array.isArray(body.techStack) ? body.techStack : undefined,
        screenshots: Array.isArray(body.screenshots) ? body.screenshots : undefined,
        seoTitle: body.seoTitle !== undefined ? String(body.seoTitle) : undefined,
        seoDescription:
          body.seoDescription !== undefined ? String(body.seoDescription) : undefined,
      },
    });

    revalidateTag("products");
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to update product." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    const deleted = await prisma.product.delete({ where: { id: Number(id) } });

    revalidateTag("products");
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${deleted.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to delete product." },
      { status: 500 }
    );
  }
}
