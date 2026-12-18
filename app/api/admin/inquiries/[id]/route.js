import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updated = await prisma.contactInquiry.update({
      where: { id: Number(id) },
      data: {
        status: body.status !== undefined ? String(body.status) : undefined,
        notes: body.notes !== undefined ? String(body.notes) : undefined,
      },
    });
    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to update inquiry." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    await prisma.contactInquiry.delete({
      where: { id: Number(id) },
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to delete inquiry." },
      { status: 500 }
    );
  }
}
