"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { track } from "@/lib/analytics";

const TIP_OPTIONS = [
  { label: "No tip", cents: 0 },
  { label: "$5", cents: 500 },
  { label: "$10", cents: 1000 },
  { label: "$25", cents: 2500 },
  { label: "$50", cents: 5000 },
];

export function ReviewForm({
  bookingId,
  creatorName,
}: {
  bookingId: string;
  creatorName: string;
}) {
  const router = useRouter();
  const [stars, setStars] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [note, setNote] = useState("");
  const [tipCents, setTipCents] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (stars === 0) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId,
          stars,
          note: note.trim() || undefined,
          tipCents,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to submit review");
        setLoading(false);
        return;
      }

      track("submit_review", { stars, tip_cents: tipCents });
      setSuccess(true);
    } catch {
      setError("Network error");
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
          <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="font-display text-xl font-semibold text-cream mb-2">
          Thank you!
        </h2>
        <p className="text-sm text-dim mb-6">
          Your review helps {creatorName} and the meetz. community.
        </p>
        <a
          href="/app/calls"
          className="inline-flex items-center rounded-[13px] px-6 py-3 text-sm font-semibold text-noir"
          style={{ background: "var(--grad-gold)" }}
        >
          Back to Calls
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-left">
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300 text-center">
          {error}
        </div>
      )}

      {/* Stars */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStars(s)}
              onMouseEnter={() => setHoveredStar(s)}
              onMouseLeave={() => setHoveredStar(0)}
              className="p-1 transition-transform hover:scale-110"
              aria-label={`${s} star${s > 1 ? "s" : ""}`}
            >
              <svg
                className={`w-9 h-9 transition-colors ${
                  s <= (hoveredStar || stars) ? "text-gold" : "text-dim-2/30"
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </button>
          ))}
        </div>
        {stars > 0 && (
          <p className="text-xs text-dim mt-1">
            {stars === 5 ? "Amazing!" : stars === 4 ? "Great" : stars === 3 ? "Good" : stars === 2 ? "Fair" : "Poor"}
          </p>
        )}
      </div>

      {/* Note */}
      <div>
        <label htmlFor="note" className="block text-xs font-medium text-dim mb-1.5">
          Leave a note (optional)
        </label>
        <textarea
          id="note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={1000}
          rows={3}
          className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 resize-none"
          placeholder="How was the experience?"
        />
      </div>

      {/* Tip */}
      <div>
        <p className="text-xs font-medium text-dim mb-2">
          Add a tip for {creatorName}
        </p>
        <div className="flex flex-wrap gap-2">
          {TIP_OPTIONS.map((t) => (
            <button
              key={t.cents}
              type="button"
              onClick={() => setTipCents(t.cents)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                tipCents === t.cents
                  ? "border-gold/40 bg-gold/15 text-gold"
                  : "border-line-soft bg-surf/60 text-dim hover:border-line"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={stars === 0 || loading}
        className="w-full rounded-[13px] py-3 text-sm font-semibold text-noir disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:brightness-110"
        style={{ background: "var(--grad-gold)" }}
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>

      <a
        href="/app/calls"
        className="block text-center text-xs text-dim hover:text-cream transition-colors"
      >
        Skip for now
      </a>
    </form>
  );
}
