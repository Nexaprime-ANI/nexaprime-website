import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim();
    const service = String(body.service || "General Inquiry").trim();
    const description = String(body.description || "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!description || description.length < 10) {
      return NextResponse.json(
        { error: "Please provide a brief project description (at least 10 characters)." },
        { status: 400 }
      );
    }

    try {
      await prisma.contactInquiry.create({
        data: {
          name,
          email,
          phone,
          company,
          service,
          description,
          status: "New",
          notes: "",
        },
      });
    } catch {
      // Allow graceful response even before MySQL is connected
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Your inquiry has been received by NexaPrime Pvt. Ltd. We will respond within one business day.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
