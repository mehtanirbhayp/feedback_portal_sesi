"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { FEEDBACK_TYPES, type FeedbackType } from "@/lib/types";

export default function SubmitFeedbackPage() {
  const [type, setType] = useState<FeedbackType>(FEEDBACK_TYPES[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    const trimmed = message.trim();
    if (!trimmed) {
      setErrorMsg("Please enter your feedback.");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/feedbacks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong.");
        return;
      }
      setStatus("success");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Try again.");
    }
  }

  if (status === "success") {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <p className="text-lg text-gray-800 mb-6">
            Thank you for helping SESI grow.
          </p>
          <Link
            href="/dashboard"
            className="inline-block py-3 px-6 bg-[var(--solar-yellow)] text-gray-900 font-medium rounded-lg hover:bg-[var(--solar-dark)] hover:text-white transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-lg mx-auto">
        <Link
          href="/dashboard"
          className="text-sm text-gray-500 hover:text-gray-700 mb-6 inline-block"
        >
          ← Back
        </Link>
        <h1 className="text-xl font-semibold text-gray-900 mb-6">
          Give Feedback
        </h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Feedback Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as FeedbackType)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--solar-yellow)]"
            >
              {FEEDBACK_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message <span className="text-gray-400">(required)</span>
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              placeholder="Your feedback..."
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--solar-yellow)] resize-y"
              required
            />
          </div>
          {errorMsg && (
            <p className="text-sm text-red-500">{errorMsg}</p>
          )}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full py-3 bg-[var(--solar-yellow)] text-gray-900 font-medium rounded-lg hover:bg-[var(--solar-dark)] hover:text-white transition-colors disabled:opacity-60"
          >
            {status === "submitting" ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </main>
  );
}
