import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const items = await prisma.contactInquiry.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ ok: true, items });
  } catch {
    return NextResponse.json({
      ok: true,
      demoMode: true,
      items: [
        {
          id: 1,
          name: "Demo Business Lead",
          email: "lead@example.com",
          phone: "+91 98000 00000",
          company: "Kolhapur Retail Co.",
          service: "Product Development",
          description: "Looking to build a custom web & mobile portal.",
          status: "New",
          notes: "",
        },
      ],
    });
  }
}
