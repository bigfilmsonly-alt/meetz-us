"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Avatar } from "@/components/ui/Avatar";

type Props = {
  bookingId: string;
  bookingStatus: string;
  scheduledAt: string;
  creator: {
    handle: string;
    headline: string;
    gradient: string;
    initials: string;
  };
  offering: {
    format: "voice" | "video";
    durationMin: number;
  };
  role: "fan" | "creator";
  userName: string;
};

type Stage = "lobby" | "consent" | "live" | "ended";

export function CallExperience({
  bookingId,
  bookingStatus,
  creator,
  offering,
  role,
  userName,
}: Props) {
  const [stage, setStage] = useState<Stage>("lobby");
  const [callId, setCallId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [micEnabled, setMicEnabled] = useState(true);
  const [camEnabled, setCamEnabled] = useState(offering.format === "video");
  const [elapsed, setElapsed] = useState(0);
  const [consentGiven, setConsentGiven] = useState(false);
  const [otherConsented, setOtherConsented] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const creatorName = creator.handle
    .split("-")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

  // Timer
  useEffect(() => {
    if (stage === "live") {
      timerRef.current = setInterval(() => {
        setElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [stage]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleJoin = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch("/api/calls/create-room", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to join");
        return;
      }
      setCallId(data.callId);

      // Check existing consent
      if (
        (role === "fan" && data.consentFan) ||
        (role === "creator" && data.consentCreator)
      ) {
        setConsentGiven(true);
      }
      if (
        (role === "fan" && data.consentCreator) ||
        (role === "creator" && data.consentFan)
      ) {
        setOtherConsented(true);
      }

      setStage("consent");
    } catch {
      setError("Network error. Please try again.");
    }
  }, [bookingId, role]);

  const handleConsent = useCallback(async () => {
    if (!callId) return;
    try {
      const res = await fetch("/api/calls/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ callId }),
      });
      if (res.ok) {
        setConsentGiven(true);
        // In production, we'd poll/subscribe for other party's consent
        // For now, proceed to live after giving consent
        setStage("live");
      }
    } catch {
      setError("Failed to record consent");
    }
  }, [callId]);

  const handleEnd = useCallback(async () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (callId) {
      await fetch("/api/calls/end", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ callId, bookingId }),
      });
    }
    setStage("ended");
  }, [callId, bookingId]);

  // Lobby
  if (stage === "lobby") {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center px-5 text-center">
        <Avatar
          initials={creator.initials}
          gradient={creator.gradient}
          size="xl"
          className="mb-5"
        />
        <h1 className="font-display text-2xl font-semibold text-cream mb-1">
          {role === "fan" ? `Call with ${creatorName}` : `Call with fan`}
        </h1>
        <p className="text-sm text-dim mb-1">{creator.headline}</p>
        <p className="text-xs text-dim-2 mb-8">
          {offering.format === "video" ? "Video" : "Voice"} call &middot; {offering.durationMin} minutes
        </p>

        {/* Mic/Cam check */}
        <div className="flex items-center gap-6 mb-8">
          <button
            onClick={() => setMicEnabled(!micEnabled)}
            className={`flex h-14 w-14 items-center justify-center rounded-full border transition-colors ${
              micEnabled
                ? "border-gold/30 bg-gold/10 text-gold"
                : "border-red-500/30 bg-red-500/10 text-red-400"
            }`}
            aria-label={micEnabled ? "Mute microphone" : "Unmute microphone"}
          >
            {micEnabled ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 19L5 5m0 0l14 14M12 18.75a6 6 0 006-6v-1.5M12 18.75a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5" />
              </svg>
            )}
          </button>

          {offering.format === "video" && (
            <button
              onClick={() => setCamEnabled(!camEnabled)}
              className={`flex h-14 w-14 items-center justify-center rounded-full border transition-colors ${
                camEnabled
                  ? "border-gold/30 bg-gold/10 text-gold"
                  : "border-red-500/30 bg-red-500/10 text-red-400"
              }`}
              aria-label={camEnabled ? "Turn off camera" : "Turn on camera"}
            >
              {camEnabled ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9.75a2.25 2.25 0 002.25-2.25V7.5a2.25 2.25 0 00-2.25-2.25H4.5A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M12 18.75H4.5a2.25 2.25 0 01-2.25-2.25V9m17.25 0V7.5a2.25 2.25 0 00-2.25-2.25H7.5M3 21l18-18" />
                </svg>
              )}
            </button>
          )}
        </div>

        {error && (
          <p className="text-sm text-red-400 mb-4">{error}</p>
        )}

        {bookingStatus !== "confirmed" ? (
          <p className="text-sm text-dim">
            This booking is not yet confirmed.
          </p>
        ) : (
          <button
            onClick={handleJoin}
            className="rounded-[13px] px-10 py-3.5 text-sm font-semibold text-noir transition-all hover:brightness-110"
            style={{ background: "var(--grad-gold)" }}
          >
            Join Call
          </button>
        )}

        <a
          href="/app/calls"
          className="mt-4 text-xs text-dim hover:text-cream transition-colors"
        >
          Back to Calls
        </a>
      </div>
    );
  }

  // Consent
  if (stage === "consent") {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center px-5 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
          <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
        </div>

        <h2 className="font-display text-2xl font-semibold text-cream mb-3">
          Recording Consent
        </h2>
        <p className="text-sm text-dim max-w-sm mb-6 leading-relaxed">
          For safety, this call may be recorded. Recordings are stored securely,
          never shared, and reviewed only if a safety concern is reported.
          Both participants must consent before recording begins.
        </p>

        {consentGiven ? (
          <div className="rounded-[14px] border border-green-500/30 bg-green-500/10 px-5 py-3 text-sm text-green-400 mb-4">
            You&apos;ve consented to recording.
            {!otherConsented && " Waiting for the other participant..."}
          </div>
        ) : (
          <button
            onClick={handleConsent}
            className="rounded-[13px] px-8 py-3 text-sm font-semibold text-noir transition-all hover:brightness-110 mb-4"
            style={{ background: "var(--grad-gold)" }}
          >
            I Consent to Recording
          </button>
        )}

        {consentGiven && (
          <button
            onClick={() => setStage("live")}
            className="rounded-[13px] px-8 py-3 text-sm font-semibold text-noir transition-all hover:brightness-110"
            style={{ background: "var(--grad-gold)" }}
          >
            Enter Call
          </button>
        )}

        <button
          onClick={() => setStage("lobby")}
          className="mt-4 text-xs text-dim hover:text-cream transition-colors"
        >
          Go back
        </button>
      </div>
    );
  }

  // Live call
  if (stage === "live") {
    const maxSeconds = offering.durationMin * 60;
    const remaining = Math.max(0, maxSeconds - elapsed);
    const isLowTime = remaining < 60;

    return (
      <div className="min-h-dvh flex flex-col bg-noir">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-line-soft">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] text-dim tracking-widest uppercase">
              Private &middot; Encrypted &middot; Recorded for safety
            </span>
          </div>
          <span className={`font-mono text-sm font-medium ${isLowTime ? "text-red-400" : "text-cream"}`}>
            {formatTime(remaining)}
          </span>
        </div>

        {/* Main call area */}
        <div className="flex-1 flex flex-col items-center justify-center px-5">
          <Avatar
            initials={creator.initials}
            gradient={creator.gradient}
            size="xl"
            className="mb-5"
          />
          <h2 className="font-display text-xl font-semibold text-cream mb-1">
            {creatorName}
          </h2>
          <p className="text-sm text-dim mb-2">
            {offering.format === "video" ? "Video" : "Voice"} Call
          </p>
          <p className="text-xs text-dim-2">
            {formatTime(elapsed)} elapsed
          </p>

          {/* In production, LiveKit video tiles render here */}
          {offering.format === "video" && (
            <div className="mt-6 w-full max-w-lg aspect-video rounded-[18px] border border-line-soft bg-surf-2/60 flex items-center justify-center">
              <p className="text-xs text-dim-2">
                Video stream connects via LiveKit
              </p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 px-5 py-8 border-t border-line-soft">
          <button
            onClick={() => setMicEnabled(!micEnabled)}
            className={`flex h-14 w-14 items-center justify-center rounded-full transition-colors ${
              micEnabled
                ? "bg-surf-2 text-cream border border-line-soft"
                : "bg-red-500/20 text-red-400 border border-red-500/30"
            }`}
            aria-label={micEnabled ? "Mute" : "Unmute"}
          >
            {micEnabled ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 19L5 5m7 13.75a6 6 0 006-6v-1.5M12 18.75a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5" />
              </svg>
            )}
          </button>

          {offering.format === "video" && (
            <button
              onClick={() => setCamEnabled(!camEnabled)}
              className={`flex h-14 w-14 items-center justify-center rounded-full transition-colors ${
                camEnabled
                  ? "bg-surf-2 text-cream border border-line-soft"
                  : "bg-red-500/20 text-red-400 border border-red-500/30"
              }`}
              aria-label={camEnabled ? "Camera off" : "Camera on"}
            >
              {camEnabled ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9.75a2.25 2.25 0 002.25-2.25V7.5a2.25 2.25 0 00-2.25-2.25H4.5A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M12 18.75H4.5a2.25 2.25 0 01-2.25-2.25V9m17.25 0V7.5a2.25 2.25 0 00-2.25-2.25H7.5M3 21l18-18" />
                </svg>
              )}
            </button>
          )}

          <button
            onClick={handleEnd}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
            aria-label="End call"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  // Ended — redirect to review
  if (stage === "ended") {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center px-5 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
          <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="font-display text-2xl font-semibold text-cream mb-2">
          Call ended
        </h2>
        <p className="text-sm text-dim mb-1">
          Duration: {formatTime(elapsed)}
        </p>
        <p className="text-xs text-dim-2 mb-8">
          Thank you for using meetz.
        </p>

        {role === "fan" && (
          <a
            href={`/app/call/${bookingId}/review`}
            className="rounded-[13px] px-8 py-3 text-sm font-semibold text-noir transition-all hover:brightness-110"
            style={{ background: "var(--grad-gold)" }}
          >
            Rate & Tip
          </a>
        )}

        <a
          href="/app/calls"
          className="mt-4 text-xs text-dim hover:text-cream transition-colors"
        >
          Back to Calls
        </a>
      </div>
    );
  }

  return null;
}
