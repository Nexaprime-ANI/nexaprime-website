import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updated = await prisma.jobOpening.update({
      where: { id: Number(id) },
      data: {
        title: body.title !== undefined ? String(body.title).trim() : undefined,
        department: body.department !== undefined ? String(body.department) : undefined,
        location: body.location !== undefined ? String(body.location) : undefined,
        employmentType:
          body.employmentType !== undefined ? String(body.employmentType) : undefined,
        experienceLevel:
          body.experienceLevel !== undefined ? String(body.experienceLevel) : undefined,
        description: body.description !== undefined ? String(body.description) : undefined,
        isPublished: body.isPublished !== undefined ? Boolean(body.isPublished) : undefined,
      },
    });

    revalidateTag("careers");
    revalidatePath("/careers");
    revalidatePath("/careers/apply");

    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to update job opening." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    await prisma.jobOpening.delete({ where: { id: Number(id) } });

    revalidateTag("careers");
    revalidatePath("/careers");
    revalidatePath("/careers/apply");

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to delete job opening." },
      { status: 500 }
    );
  }
}
