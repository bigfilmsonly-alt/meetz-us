"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function InviteCreatorForm({ agencyId, defaultSplit }: { agencyId: string; defaultSplit: number }) {
  const [handle, setHandle] = useState("");
  const [split, setSplit] = useState(String(defaultSplit));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault();
    if (!handle.trim()) return;
    setLoading(true);
    setError(null);
    setSuccess(false);

    const res = await fetch("/api/agency/invite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agencyId, handle: handle.trim(), splitPct: parseInt(split) }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Failed to invite");
      return;
    }

    setSuccess(true);
    setHandle("");
    router.refresh();
    setTimeout(() => setSuccess(false), 3000);
  }

  return (
    <form onSubmit={handleInvite} className="rounded-[16px] border border-line-soft bg-surf/60 p-4">
      <p className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Add a Creator</p>

      {error && <p className="text-xs text-red-400 mb-2">{error}</p>}
      {success && <p className="text-xs text-green-400 mb-2">Creator added to roster!</p>}

      <div className="flex gap-2">
        <input
          type="text"
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
          placeholder="Creator handle (e.g. aria-chen)"
          className="flex-1 rounded-[10px] border border-line-soft bg-surf/80 px-3 py-2 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none"
        />
        <select
          value={split}
          onChange={(e) => setSplit(e.target.value)}
          className="rounded-[10px] border border-line-soft bg-surf/80 px-2 py-2 text-xs text-cream focus:border-gold/40 focus:outline-none"
        >
          {[60, 65, 70, 75, 80, 85, 90, 95].map((s) => (
            <option key={s} value={s}>{s}/{100 - s}</option>
          ))}
        </select>
        <button
          type="submit"
          disabled={loading || !handle.trim()}
          className="rounded-[10px] px-4 py-2 text-xs font-semibold text-noir disabled:opacity-30 hover:brightness-110"
          style={{ background: "var(--grad-gold)" }}
        >
          {loading ? "..." : "Add"}
        </button>
      </div>
    </form>
  );
}
