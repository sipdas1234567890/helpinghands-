"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Lock, LogIn } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card mx-auto max-w-md p-7 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#A855F7]/30 bg-[#7C3AED]/15 text-[#C084FC]">
          <Lock className="h-5 w-5 stroke-[1.6]" />
        </span>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C084FC]">
            Role-Protected CMS
          </p>
          <h1 className="font-heading text-2xl font-bold text-[#F8FAFC]">
            Helping Hands Admin
          </h1>
        </div>
      </div>

      <p className="mt-4 text-sm text-[#A1A1AA]">
        Sign in to manage enquiries, CSV exports, 2023–2026 milestone verifications, GloveCom
        stages, programmes, and confirmed operational channels.
      </p>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/10 p-3.5 text-xs text-[#F8FAFC]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="admin-username" className="block text-sm font-medium text-[#F8FAFC]">
            Administrator Username
          </label>
          <input
            id="admin-username"
            type="text"
            required
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin"
            className="mt-1.5 min-h-[46px] w-full rounded-[10px] border border-white/15 bg-[#13131A] px-3.5 text-sm text-[#F8FAFC] focus:border-[#A855F7] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="admin-password" className="block text-sm font-medium text-[#F8FAFC]">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 min-h-[46px] w-full rounded-[10px] border border-white/15 bg-[#13131A] px-3.5 text-sm text-[#F8FAFC] focus:border-[#A855F7] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A855F7] disabled:opacity-60"
        >
          <LogIn className="h-4 w-4 stroke-[1.75]" />
          <span>{loading ? "Authenticating..." : "Sign In to Admin CMS"}</span>
        </button>
      </form>
    </div>
  );
}
