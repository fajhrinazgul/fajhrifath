
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createAdminSession } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const username = body?.username;
    const password = body?.password;

    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      username.length > 100 ||
      password.length > 200
    ) {
      return NextResponse.json(
        { success: false, message: "Username atau password salah." },
        { status: 401 },
      );
    }

    const expectedUsername = process.env.ADMIN_USERNAME;
    const passwordHash = process.env.ADMIN_PASSWORD_HASH;

    if (!expectedUsername || !passwordHash) {
      console.error("Admin environment variables belum dikonfigurasi.");

      return NextResponse.json(
        { success: false, message: "Konfigurasi server belum lengkap." },
        { status: 500 },
      );
    }

    const validPassword = await bcrypt.compare(password, passwordHash);
    const validUsername = username === expectedUsername;

    if (!validUsername || !validPassword) {
      return NextResponse.json(
        { success: false, message: "Username atau password salah." },
        { status: 401 },
      );
    }

    await createAdminSession(expectedUsername);

    return NextResponse.json({
      success: true,
      message: "Login berhasil.",
    });
  } catch (error) {
    console.error("Admin login error:", error);

    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan pada server." },
      { status: 500 },
    );
  }
}
