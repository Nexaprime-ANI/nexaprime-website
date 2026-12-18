import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { ADMIN_COOKIE_NAME, signAdminToken } from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    let user = null;
    try {
      const dbUser = await prisma.adminUser.findUnique({ where: { email } });
      if (dbUser) {
        const valid = await bcrypt.compare(password, dbUser.passwordHash);
        if (valid) {
          user = {
            id: dbUser.id,
            email: dbUser.email,
            name: dbUser.name,
            role: dbUser.role,
          };
        }
      }
    } catch {
      // Fallback to .env admin credentials if MySQL isn't initialized yet
    }

    if (!user) {
      const envEmail = (process.env.ADMIN_EMAIL || "admin@nexaprime.in").toLowerCase();
      const envPass = process.env.ADMIN_PASSWORD || "ChangeMe@123";
      if (email === envEmail && password === envPass) {
        user = {
          id: 0,
          email: envEmail,
          name: "NexaPrime Super Admin",
          role: "SUPER_ADMIN",
        };
      }
    }

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.url.startsWith("https://");

    const token = await signAdminToken(user);
    const response = NextResponse.json({ ok: true, user });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to sign in right now." },
      { status: 500 }
    );
  }
}
