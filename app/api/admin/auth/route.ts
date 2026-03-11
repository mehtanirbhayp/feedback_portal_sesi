import { NextRequest, NextResponse } from "next/server";

const ADMIN_PASSWORD = process.env.SESI_ADMIN_PASSWORD || "admin2024";

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();
    if (!password || typeof password !== "string") {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    const ok = password.trim() === ADMIN_PASSWORD;
    return NextResponse.json({ ok });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
