import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const items = await prisma.jobOpening.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ ok: true, items });
  } catch {
    return NextResponse.json({ ok: true, demoMode: true, items: [] });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    if (!title) {
      return NextResponse.json({ error: "Job title is required." }, { status: 400 });
    }

    const created = await prisma.jobOpening.create({
      data: {
        title,
        department: String(body.department || "Engineering"),
        location: String(body.location || "Kolhapur, Maharashtra, India"),
        employmentType: String(body.employmentType || "Full-Time"),
        experienceLevel: String(body.experienceLevel || "1-3 Years"),
        description: String(body.description || ""),
        isPublished: body.isPublished !== undefined ? Boolean(body.isPublished) : true,
      },
    });

    revalidateTag("careers");
    revalidatePath("/careers");
    revalidatePath("/careers/apply");

    return NextResponse.json({ ok: true, item: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to create job opening." },
      { status: 500 }
    );
  }
}
