"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Feedback } from "@/lib/types";

function timeAgo(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const sec = Math.floor((now.getTime() - d.getTime()) / 1000);
  if (sec < 60) return "just now";
  if (sec < 3600) return `${Math.floor(sec / 60)}m ago`;
  if (sec < 86400) return `${Math.floor(sec / 3600)}h ago`;
  if (sec < 2592000) return `${Math.floor(sec / 86400)}d ago`;
  return d.toLocaleDateString();
}

export default function ViewFeedbacksPage() {
  const [list, setList] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/feedbacks")
      .then((r) => r.json())
      .then((data) => {
        setList(Array.isArray(data) ? data : []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/dashboard"
          className="text-sm text-gray-500 hover:text-gray-700 mb-6 inline-block"
        >
          ← Back
        </Link>
        <h1 className="text-xl font-semibold text-gray-900 mb-6">
          All Feedback
        </h1>
        {loading ? (
          <p className="text-gray-500 text-sm">Loading...</p>
        ) : list.length === 0 ? (
          <p className="text-gray-500 text-sm">No feedback yet.</p>
        ) : (
          <ul className="space-y-4">
            {list.map((f) => (
              <li
                key={f.id}
                className="p-4 border border-gray-200 rounded-lg bg-gray-50/50"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-medium text-[var(--solar-dark)] bg-[var(--solar-yellow)]/30 px-2 py-0.5 rounded">
                    {f.type}
                  </span>
                  <span className="text-xs text-gray-400">
                    {timeAgo(f.createdAt)}
                  </span>
                </div>
                <p className="text-gray-800 text-sm whitespace-pre-wrap">
                  {f.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
