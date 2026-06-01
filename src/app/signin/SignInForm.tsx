"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter, useSearchParams } from "next/navigation";

export function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    const redirect = searchParams.get("redirect") || "/app";
    router.push(redirect);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="block text-xs font-medium text-dim mb-1.5"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
          placeholder="you@example.com"
          autoComplete="email"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-xs font-medium text-dim mb-1.5"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
          placeholder="Your password"
          autoComplete="current-password"
          minLength={6}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-[13px] py-3 text-sm font-semibold text-noir transition-all duration-200 hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: "var(--grad-gold)" }}
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
