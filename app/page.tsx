"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

const SESSION_KEY = "sesi_portal_unlocked";

export default function PasswordGatePage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (data.ok) {
      if (typeof window !== "undefined") {
        localStorage.setItem(SESSION_KEY, "1");
      }
      router.push("/dashboard");
      router.refresh();
    } else {
      setError("Incorrect password");
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          SESI Internal Portal
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Enter access password
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--solar-yellow)] focus:border-transparent"
            autoFocus
            required
          />
          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}
          <button
            type="submit"
            className="w-full py-3 bg-[var(--solar-yellow)] text-gray-900 font-medium rounded-lg hover:bg-[var(--solar-dark)] hover:text-white transition-colors"
          >
            Enter
          </button>
        </form>
      </div>
    </main>
  );
}
