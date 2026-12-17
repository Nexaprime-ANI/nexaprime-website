import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const items = await prisma.candidateApplication.findMany({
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
          applicationId: "NP-DEMO-001",
          fullName: "Aarav Sharma (Demo Preview)",
          email: "aarav.sharma@example.com",
          mobile: "+91 98765 43210",
          location: "Pune",
          state: "Maharashtra",
          applyingFor: "Full-Stack Web Engineering (Next.js / React / Node.js)",
          experienceLevel: "Junior (1-2 Years)",
          highestQualification: "B.Tech / B.E.",
          passingYear: "2025",
          college: "Pune Institute of Computer Technology",
          skills: ["JavaScript", "React", "Next.js", "Node.js"],
          projectExperience: "Built a SaaS dashboard with Next.js and MySQL.",
          status: "New",
          notes: "",
        },
      ],
    });
  }
}
