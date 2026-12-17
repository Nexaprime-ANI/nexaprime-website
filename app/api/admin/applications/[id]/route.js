import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updated = await prisma.candidateApplication.update({
      where: { id: Number(id) },
      data: {
        status: body.status !== undefined ? String(body.status) : undefined,
        notes: body.notes !== undefined ? String(body.notes) : undefined,
      },
    });
    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to update application." },
      { status: 500 }
    );
  }
}
