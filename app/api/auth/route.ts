import { NextRequest, NextResponse } from "next/server";

const SITE_PASSWORD = process.env.SESI_PORTAL_PASSWORD || "sesi2024";

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();
    if (!password || typeof password !== "string") {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    const ok = password.trim() === SITE_PASSWORD;
    return NextResponse.json({ ok });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
