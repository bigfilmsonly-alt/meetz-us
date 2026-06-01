"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AgencyOnboardingForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [defaultSplit, setDefaultSplit] = useState("80");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    setError(null);

    const res = await fetch("/api/agency/onboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), defaultSplitPct: parseInt(defaultSplit) }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to create agency");
      setLoading(false);
      return;
    }

    router.push("/agency");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</div>
      )}

      <div>
        <label htmlFor="agency-name" className="block text-xs font-medium text-dim mb-1.5">Agency Name</label>
        <input
          id="agency-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20"
          placeholder="Your agency name"
        />
      </div>

      <div>
        <label htmlFor="split" className="block text-xs font-medium text-dim mb-1.5">
          Default Creator Split (%)
        </label>
        <p className="text-[10px] text-dim-2 mb-2">
          The percentage of each booking that goes to the creator. The rest is your agency fee.
        </p>
        <div className="flex items-center gap-3">
          <input
            id="split"
            type="range"
            min="50"
            max="95"
            step="5"
            value={defaultSplit}
            onChange={(e) => setDefaultSplit(e.target.value)}
            className="flex-1 accent-gold"
          />
          <div className="rounded-lg border border-line-soft bg-surf/80 px-3 py-1.5 text-sm text-cream min-w-[70px] text-center">
            {defaultSplit}/{100 - parseInt(defaultSplit)}
          </div>
        </div>
        <p className="text-[10px] text-dim-2 mt-1">
          Creator gets {defaultSplit}%, agency gets {100 - parseInt(defaultSplit)}%
        </p>
      </div>

      <button
        type="submit"
        disabled={loading || !name.trim()}
        className="w-full rounded-[13px] py-3 text-sm font-semibold text-noir disabled:opacity-30 hover:brightness-110"
        style={{ background: "var(--grad-gold)" }}
      >
        {loading ? "Creating..." : "Create Agency"}
      </button>
    </form>
  );
}
