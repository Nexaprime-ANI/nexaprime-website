import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { companyConfig } from "@/config/company";

export async function GET() {
  try {
    const row = await prisma.siteSettings.findUnique({ where: { key: "default" } });
    if (row) return NextResponse.json({ ok: true, settings: row });
  } catch {
    // Fall back to static config when DB is not yet connected
  }

  return NextResponse.json({
    ok: true,
    settings: {
      key: "default",
      tagline: companyConfig.tagline,
      heroHeadline: companyConfig.heroHeadline,
      heroSupporting: companyConfig.heroSupporting,
      email: companyConfig.contact.email,
      careersEmail: companyConfig.contact.careersEmail,
      phone: companyConfig.contact.phone || "",
      isPhonePublic: companyConfig.contact.isPhonePublic,
      addressLine: companyConfig.location.addressLine,
      isExactAddressPublic: companyConfig.location.isExactAddressPublic,
      workingHours: companyConfig.contact.workingHours,
      responseSla: companyConfig.contact.responseSla,
      vision: companyConfig.vision,
      mission: companyConfig.mission,
      socialLinks: companyConfig.social,
    },
  });
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const data = {
      tagline: String(body.tagline || companyConfig.tagline),
      heroHeadline: String(body.heroHeadline || companyConfig.heroHeadline),
      heroSupporting: String(body.heroSupporting || companyConfig.heroSupporting),
      email: String(body.email || companyConfig.contact.email),
      careersEmail: String(body.careersEmail || companyConfig.contact.careersEmail),
      phone: String(body.phone || ""),
      isPhonePublic: Boolean(body.isPhonePublic),
      addressLine: String(body.addressLine || companyConfig.location.addressLine),
      isExactAddressPublic: Boolean(body.isExactAddressPublic),
      workingHours: String(body.workingHours || companyConfig.contact.workingHours),
      responseSla: String(body.responseSla || companyConfig.contact.responseSla),
      vision: String(body.vision || companyConfig.vision),
      mission: String(body.mission || companyConfig.mission),
      socialLinks: Array.isArray(body.socialLinks) ? body.socialLinks : companyConfig.social,
    };

    const updated = await prisma.siteSettings.upsert({
      where: { key: "default" },
      update: data,
      create: { key: "default", ...data },
    });

    revalidateTag("company");
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");

    return NextResponse.json({ ok: true, settings: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Failed to save settings to MySQL." },
      { status: 500 }
    );
  }
}
