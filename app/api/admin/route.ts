import { NextRequest, NextResponse } from "next/server";
import {
  getAllFeedbacks,
  deleteFeedback,
  setReviewed,
} from "@/lib/storage";

const ADMIN_PASSWORD = process.env.SESI_ADMIN_PASSWORD || "admin2024";

function checkAdmin(request: NextRequest): boolean {
  const auth = request.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return false;
  return auth.slice(7) === ADMIN_PASSWORD;
}

export async function GET(request: NextRequest) {
  if (!checkAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const list = getAllFeedbacks();
  return NextResponse.json(list);
}

export async function PATCH(request: NextRequest) {
  if (!checkAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { id, reviewed } = body;
    if (id && typeof reviewed === "boolean") {
      const ok = setReviewed(id, reviewed);
      return NextResponse.json({ ok });
    }
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!checkAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }
  const ok = deleteFeedback(id);
  return NextResponse.json({ ok });
}
