import path from "path";
import fs from "fs";
import type { Feedback } from "./types";

function resolveDataPath(): string {
  if (process.env.DATA_FILE_PATH) {
    return process.env.DATA_FILE_PATH;
  }

  // In serverless environments like Vercel the filesystem is read-only
  // except for /tmp, so use that in production.
  if (process.env.VERCEL || process.env.NODE_ENV === "production") {
    return path.join("/tmp", "sesi-feedback", "feedback.json");
  }

  return path.join(process.cwd(), "data", "feedback.json");
}

const DATA_PATH = resolveDataPath();

function ensureDir() {
  const dir = path.dirname(DATA_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function readAll(): Feedback[] {
  try {
    ensureDir();
    if (fs.existsSync(DATA_PATH)) {
      const raw = fs.readFileSync(DATA_PATH, "utf-8");
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data : [];
    }
  } catch {
    // ignore
  }
  return [];
}

function writeAll(feedbacks: Feedback[]) {
  ensureDir();
  fs.writeFileSync(DATA_PATH, JSON.stringify(feedbacks, null, 2), "utf-8");
}

export function getAllFeedbacks(): Feedback[] {
  return readAll();
}

export function addFeedback(feedback: Omit<Feedback, "id" | "createdAt" | "reviewed">): Feedback {
  const list = readAll();
  const newOne: Feedback = {
    ...feedback,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    reviewed: false,
  };
  list.unshift(newOne);
  writeAll(list);
  return newOne;
}

export function deleteFeedback(id: string): boolean {
  const list = readAll().filter((f) => f.id !== id);
  if (list.length === readAll().length) return false;
  writeAll(list);
  return true;
}

export function setReviewed(id: string, reviewed: boolean): boolean {
  const list = readAll();
  const idx = list.findIndex((f) => f.id === id);
  if (idx === -1) return false;
  list[idx] = { ...list[idx], reviewed };
  writeAll(list);
  return true;
}
