"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES } from "@/lib/constants";

type Step = "apply" | "identity" | "profile" | "rates" | "done";

const STEPS: { key: Step; label: string }[] = [
  { key: "apply", label: "Apply" },
  { key: "identity", label: "Identity" },
  { key: "profile", label: "Profile" },
  { key: "rates", label: "Rates" },
  { key: "done", label: "Live" },
];

export function OnboardingWizard({ isAuthed }: { isAuthed: boolean }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>(isAuthed ? "identity" : "apply");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [handle, setHandle] = useState("");
  const [headline, setHeadline] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [bio, setBio] = useState("");
  const [quote, setQuote] = useState("");
  const [languages, setLanguages] = useState("English");

  // Rates
  const [videoPrice, setVideoPrice] = useState("75");
  const [videoDuration, setVideoDuration] = useState("15");
  const [voicePrice, setVoicePrice] = useState("50");
  const [voiceDuration, setVoiceDuration] = useState("15");
  const [includeVoice, setIncludeVoice] = useState(true);

  const currentIndex = STEPS.findIndex((s) => s.key === step);

  async function handleCreateProfile() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/creator/onboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          handle: handle.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
          headline,
          category,
          city,
          bio,
          quote,
          languages: languages.split(",").map((l) => l.trim()).filter(Boolean),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create profile");
        setLoading(false);
        return;
      }

      setStep("rates");
    } catch {
      setError("Network error");
    }
    setLoading(false);
  }

  async function handleSaveRates() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/creator/rates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          offerings: [
            {
              format: "video",
              durationMin: parseInt(videoDuration),
              priceCents: Math.round(parseFloat(videoPrice) * 100),
            },
            ...(includeVoice
              ? [
                  {
                    format: "voice",
                    durationMin: parseInt(voiceDuration),
                    priceCents: Math.round(parseFloat(voicePrice) * 100),
                  },
                ]
              : []),
          ],
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save rates");
        setLoading(false);
        return;
      }

      setStep("done");
    } catch {
      setError("Network error");
    }
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-lg px-5 py-10">
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-1 mb-10">
        {STEPS.map((s, i) => (
          <div key={s.key} className="flex items-center gap-1">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                i <= currentIndex
                  ? "bg-gold text-noir"
                  : "bg-surf-2 text-dim border border-line-soft"
              }`}
            >
              {i + 1}
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-6 h-px ${i < currentIndex ? "bg-gold/40" : "bg-line-soft"}`} />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Step: Apply (signup) */}
      {step === "apply" && (
        <div className="text-center">
          <h1 className="font-display text-3xl font-semibold text-cream mb-3">
            Become a Creator
          </h1>
          <p className="text-sm text-dim mb-8 max-w-sm mx-auto">
            Share your expertise through private 1-on-1 calls. Verified creators earn on their own schedule.
          </p>
          <a
            href="/signup"
            className="inline-flex items-center rounded-[13px] px-8 py-3 text-sm font-semibold text-noir hover:brightness-110"
            style={{ background: "var(--grad-gold)" }}
          >
            Create Account to Get Started
          </a>
          <p className="mt-4 text-xs text-dim-2">
            Already have an account?{" "}
            <a href="/signin?redirect=/onboarding/creator" className="text-gold hover:underline">
              Sign in
            </a>
          </p>
        </div>
      )}

      {/* Step: Identity verification */}
      {step === "identity" && (
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
            <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          <h2 className="font-display text-2xl font-semibold text-cream mb-2">
            Verify Your Identity
          </h2>
          <p className="text-sm text-dim mb-6 max-w-sm mx-auto leading-relaxed">
            All creators must verify their identity through Stripe Identity. This confirms you&apos;re 18+ and earns the verified badge.
          </p>

          <div className="rounded-[14px] border border-line-soft bg-surf/60 p-5 mb-6 text-left space-y-3">
            {["Government-issued photo ID", "Must be 18 years or older", "Takes about 2 minutes", "Powered by Stripe — your data is secure"].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span className="text-sm text-dim">{item}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              // In production: redirect to Stripe Identity verification session
              // For now, skip to profile step
              setStep("profile");
            }}
            className="rounded-[13px] px-8 py-3 text-sm font-semibold text-noir hover:brightness-110"
            style={{ background: "var(--grad-gold)" }}
          >
            Start Verification
          </button>
          <p className="mt-3 text-[10px] text-dim-2">
            In production, this launches Stripe Identity. For development, click to proceed.
          </p>
        </div>
      )}

      {/* Step: Profile */}
      {step === "profile" && (
        <div>
          <h2 className="font-display text-2xl font-semibold text-cream mb-1">
            Build Your Profile
          </h2>
          <p className="text-sm text-dim mb-6">
            This is how fans will discover and learn about you.
          </p>

          <div className="space-y-4">
            <div>
              <label htmlFor="handle" className="block text-xs font-medium text-dim mb-1.5">
                Handle (your URL: meetz.us/c/your-handle)
              </label>
              <input
                id="handle"
                type="text"
                required
                value={handle}
                onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))}
                className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20"
                placeholder="your-name"
              />
            </div>

            <div>
              <label htmlFor="headline" className="block text-xs font-medium text-dim mb-1.5">
                Headline
              </label>
              <input
                id="headline"
                type="text"
                required
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20"
                placeholder="Grammy-nominated vocalist & vocal coach"
                maxLength={100}
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-xs font-medium text-dim mb-1.5">
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20"
              >
                <option value="">Select a category</option>
                {CATEGORIES.filter((c) => c !== "All").map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="city" className="block text-xs font-medium text-dim mb-1.5">
                City
              </label>
              <input
                id="city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20"
                placeholder="Los Angeles"
              />
            </div>

            <div>
              <label htmlFor="bio" className="block text-xs font-medium text-dim mb-1.5">
                Bio
              </label>
              <textarea
                id="bio"
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 resize-none"
                placeholder="Tell fans what to expect from a call with you..."
                maxLength={1000}
              />
            </div>

            <div>
              <label htmlFor="quote" className="block text-xs font-medium text-dim mb-1.5">
                Quote (optional)
              </label>
              <input
                id="quote"
                type="text"
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20"
                placeholder="Your motto or signature phrase"
                maxLength={200}
              />
            </div>

            <div>
              <label htmlFor="languages" className="block text-xs font-medium text-dim mb-1.5">
                Languages (comma-separated)
              </label>
              <input
                id="languages"
                type="text"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                className="w-full rounded-[13px] border border-line-soft bg-surf/80 px-4 py-3 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20"
                placeholder="English, Spanish"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep("identity")}
              className="flex-1 rounded-[13px] border border-line-soft py-3 text-sm font-medium text-dim hover:text-cream"
            >
              Back
            </button>
            <button
              onClick={handleCreateProfile}
              disabled={loading || !handle || !headline || !category}
              className="flex-1 rounded-[13px] py-3 text-sm font-semibold text-noir disabled:opacity-30 hover:brightness-110"
              style={{ background: "var(--grad-gold)" }}
            >
              {loading ? "Saving..." : "Continue"}
            </button>
          </div>
        </div>
      )}

      {/* Step: Rates */}
      {step === "rates" && (
        <div>
          <h2 className="font-display text-2xl font-semibold text-cream mb-1">
            Set Your Rates
          </h2>
          <p className="text-sm text-dim mb-6">
            Choose your call formats and pricing. You can change these anytime.
          </p>

          {/* Video */}
          <div className="rounded-[14px] border border-line-soft bg-surf/60 p-5 mb-4">
            <p className="text-sm font-medium text-cream mb-3">Video Call</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-dim mb-1">Duration (min)</label>
                <select
                  value={videoDuration}
                  onChange={(e) => setVideoDuration(e.target.value)}
                  className="w-full rounded-[10px] border border-line-soft bg-surf/80 px-3 py-2 text-sm text-cream focus:border-gold/40 focus:outline-none"
                >
                  <option value="15">15 min</option>
                  <option value="30">30 min</option>
                  <option value="45">45 min</option>
                  <option value="60">60 min</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-dim mb-1">Price ($)</label>
                <input
                  type="number"
                  min="5"
                  max="1000"
                  value={videoPrice}
                  onChange={(e) => setVideoPrice(e.target.value)}
                  className="w-full rounded-[10px] border border-line-soft bg-surf/80 px-3 py-2 text-sm text-cream focus:border-gold/40 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Voice toggle */}
          <div className="rounded-[14px] border border-line-soft bg-surf/60 p-5 mb-4">
            <label className="flex items-center justify-between cursor-pointer mb-3">
              <span className="text-sm font-medium text-cream">Voice Call</span>
              <div
                className={`relative w-10 h-5 rounded-full transition-colors ${includeVoice ? "bg-gold" : "bg-surf-3"}`}
                onClick={() => setIncludeVoice(!includeVoice)}
                role="switch"
                aria-checked={includeVoice}
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setIncludeVoice(!includeVoice)}
              >
                <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-cream transition-transform ${includeVoice ? "translate-x-5" : "translate-x-0.5"}`} />
              </div>
            </label>
            {includeVoice && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-dim mb-1">Duration (min)</label>
                  <select
                    value={voiceDuration}
                    onChange={(e) => setVoiceDuration(e.target.value)}
                    className="w-full rounded-[10px] border border-line-soft bg-surf/80 px-3 py-2 text-sm text-cream focus:border-gold/40 focus:outline-none"
                  >
                    <option value="15">15 min</option>
                    <option value="30">30 min</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-dim mb-1">Price ($)</label>
                  <input
                    type="number"
                    min="5"
                    max="500"
                    value={voicePrice}
                    onChange={(e) => setVoicePrice(e.target.value)}
                    className="w-full rounded-[10px] border border-line-soft bg-surf/80 px-3 py-2 text-sm text-cream focus:border-gold/40 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep("profile")}
              className="flex-1 rounded-[13px] border border-line-soft py-3 text-sm font-medium text-dim hover:text-cream"
            >
              Back
            </button>
            <button
              onClick={handleSaveRates}
              disabled={loading}
              className="flex-1 rounded-[13px] py-3 text-sm font-semibold text-noir disabled:opacity-30 hover:brightness-110"
              style={{ background: "var(--grad-gold)" }}
            >
              {loading ? "Saving..." : "Go Live"}
            </button>
          </div>
        </div>
      )}

      {/* Step: Done */}
      {step === "done" && (
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gold/10">
            <svg className="w-10 h-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="font-display text-3xl font-semibold text-cream mb-2">
            You&apos;re live!
          </h2>
          <p className="text-sm text-dim mb-8 max-w-sm mx-auto">
            Your creator profile is active. Set your availability in the Studio to start receiving bookings.
          </p>
          <a
            href="/studio"
            className="inline-flex items-center rounded-[13px] px-8 py-3 text-sm font-semibold text-noir hover:brightness-110"
            style={{ background: "var(--grad-gold)" }}
          >
            Open Studio
          </a>
        </div>
      )}
    </div>
  );
}
