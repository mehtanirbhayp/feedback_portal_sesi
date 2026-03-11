"use client";

import { useEffect, useState } from "react";
import type { Feedback } from "@/lib/types";
import { FEEDBACK_TYPES } from "@/lib/types";

const ADMIN_KEY = "sesi_admin_token";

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

function getAuthHeader(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const t = sessionStorage.getItem(ADMIN_KEY);
  return t ? { Authorization: `Bearer ${t}` } : {};
}

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [list, setList] = useState<Feedback[]>([]);
  const [filterType, setFilterType] = useState<string>("all");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const t = sessionStorage.getItem(ADMIN_KEY);
    setUnlocked(!!t);
  }, []);

  useEffect(() => {
    if (!unlocked) return;
    fetch("/api/admin", { headers: getAuthHeader() })
      .then((r) => {
        if (r.status === 401) {
          sessionStorage.removeItem(ADMIN_KEY);
          setUnlocked(false);
          return [];
        }
        return r.json();
      })
      .then((data) => setList(Array.isArray(data) ? data : []))
      .catch(() => setList([]));
  }, [unlocked]);

  async function handleAdminLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (data.ok) {
      sessionStorage.setItem(ADMIN_KEY, password);
      setUnlocked(true);
      setPassword("");
    } else {
      setError("Incorrect admin password");
    }
  }

  function refetch() {
    fetch("/api/admin", { headers: getAuthHeader() })
      .then((r) => r.json())
      .then((data) => setList(Array.isArray(data) ? data : []));
  }

  async function deleteFeedback(id: string) {
    if (!confirm("Delete this feedback?")) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: getAuthHeader(),
      });
      const data = await res.json();
      if (data.ok) refetch();
    } finally {
      setLoading(false);
    }
  }

  async function toggleReviewed(f: Feedback) {
    setLoading(true);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...getAuthHeader() },
        body: JSON.stringify({ id: f.id, reviewed: !f.reviewed }),
      });
      const data = await res.json();
      if (data.ok) refetch();
    } finally {
      setLoading(false);
    }
  }

  if (unlocked === null) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <span className="text-gray-400 text-sm">Loading...</span>
      </main>
    );
  }

  if (!unlocked) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-sm text-center">
          <h1 className="text-xl font-semibold text-gray-900 mb-4">
            Admin Access
          </h1>
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-900"
            >
              Enter
            </button>
          </form>
        </div>
      </main>
    );
  }

  const filtered =
    filterType === "all"
      ? list
      : list.filter((f) => f.type === filterType);
  const byType: Record<string, number> = {};
  list.forEach((f) => {
    byType[f.type] = (byType[f.type] || 0) + 1;
  });

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-xl font-semibold text-gray-900 mb-6">
          Admin Panel
        </h1>

        {/* Analytics */}
        <section className="mb-8 p-4 border border-gray-200 rounded-lg bg-gray-50/50">
          <h2 className="text-sm font-medium text-gray-700 mb-3">
            Summary
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Total feedback</p>
              <p className="font-medium text-gray-900">{list.length}</p>
            </div>
            <div className="col-span-3 sm:col-span-3">
              <p className="text-gray-500 mb-1">By category</p>
              <div className="flex flex-wrap gap-2">
                {FEEDBACK_TYPES.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-[var(--solar-yellow)]/40 text-gray-700 px-2 py-0.5 rounded"
                  >
                    {t}: {byType[t] ?? 0}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Filter */}
        <div className="mb-4 flex items-center gap-2">
          <label className="text-sm text-gray-600">Filter:</label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm"
          >
            <option value="all">All</option>
            {FEEDBACK_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* List */}
        <ul className="space-y-4">
          {filtered.map((f) => (
            <li
              key={f.id}
              className={`p-4 border rounded-lg ${
                f.reviewed ? "border-gray-200 bg-gray-50/30" : "border-amber-200 bg-amber-50/20"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-medium text-[var(--solar-dark)] bg-[var(--solar-yellow)]/40 px-2 py-0.5 rounded">
                  {f.type}
                </span>
                <span className="text-xs text-gray-400">
                  {timeAgo(f.createdAt)}
                  {f.reviewed && " · Reviewed"}
                </span>
              </div>
              <p className="text-gray-800 text-sm whitespace-pre-wrap mb-2">
                {f.message}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => toggleReviewed(f)}
                  disabled={loading}
                  className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50"
                >
                  {f.reviewed ? "Unmark" : "Mark reviewed"}
                </button>
                <button
                  type="button"
                  onClick={() => deleteFeedback(f.id)}
                  disabled={loading}
                  className="text-xs px-2 py-1 border border-red-200 text-red-600 rounded hover:bg-red-50 disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
        {filtered.length === 0 && (
          <p className="text-gray-500 text-sm">No feedback to show.</p>
        )}
      </div>
    </main>
  );
}
