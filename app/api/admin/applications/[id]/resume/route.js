import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const app = await prisma.candidateApplication.findUnique({
      where: { id: Number(id) },
    });

    if (!app || !app.resumePath) {
      return NextResponse.json(
        { error: "Resume file not found." },
        { status: 404 }
      );
    }

    const safePath = path.join(process.cwd(), "uploads", "resumes", path.basename(app.resumePath));
    const fileBuffer = await readFile(safePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${app.resumeFileName || "resume.pdf"}"`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to read resume file." },
      { status: 404 }
    );
  }
}
