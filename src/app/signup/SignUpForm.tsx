"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function SignUpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);

    // Auto-redirect after signup (if email confirmation disabled)
    setTimeout(() => {
      router.push("/app");
      router.refresh();
    }, 500);
  }

  if (success) {
    return (
      <div className="rounded-[18px] border border-gold/30 bg-gold/5 p-6 text-center">
        <p className="text-sm text-cream font-medium mb-1">Welcome to meetz.</p>
        <p className="text-xs text-dim">
          Check your email to confirm your account, or you&apos;ll be redirected shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-xs font-medium text-dim mb-1.5">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
          placeholder="Your name"
          autoComplete="name"
        />
      </div>

      <div>
        <label htmlFor="signup-email" className="block text-xs font-medium text-dim mb-1.5">
          Email
        </label>
        <input
          id="signup-email"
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
        <label htmlFor="signup-password" className="block text-xs font-medium text-dim mb-1.5">
          Password
        </label>
        <input
          id="signup-password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
          placeholder="At least 6 characters"
          autoComplete="new-password"
          minLength={6}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-[13px] py-3 text-sm font-semibold text-noir transition-all duration-200 hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: "var(--grad-gold)" }}
      >
        {loading ? "Creating account..." : "Create Account"}
      </button>
    </form>
  );
}
