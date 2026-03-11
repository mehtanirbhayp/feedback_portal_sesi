import { NextRequest, NextResponse } from "next/server";
import { getAllFeedbacks, addFeedback } from "@/lib/storage";
import { FEEDBACK_TYPES } from "@/lib/types";

function sanitize(str: string, maxLen: number): string {
  return String(str).slice(0, maxLen).trim();
}

export async function GET() {
  const list = getAllFeedbacks();
  return NextResponse.json(list);
}

// Cooldown between submissions from the same IP.
// Set to 0 to effectively disable rate limiting for now.
const COOLDOWN_MS = 0;
const recentIps = new Map<string, number>();

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const now = Date.now();
  const last = recentIps.get(ip);
  if (last != null && now - last < COOLDOWN_MS) {
    return NextResponse.json(
      { error: "Please wait a minute before submitting again." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const type = body.type;
    const message = sanitize(body.message || "", 5000);

    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }
    const validTypes = FEEDBACK_TYPES as readonly string[];
    if (!type || !validTypes.includes(type)) {
      return NextResponse.json(
        { error: "Invalid feedback type." },
        { status: 400 }
      );
    }

    const feedback = addFeedback({ type, message });
    recentIps.set(ip, now);
    return NextResponse.json(feedback);
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }
}
