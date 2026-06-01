"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

type Offering = {
  id: string;
  format: string;
  duration_min: number;
  price_cents: number;
};

type Availability = {
  weekday: number;
  start_time: string;
  end_time: string;
  timezone: string;
};

type Props = {
  creator: { id: string; handle: string; name: string };
  offerings: Offering[];
  availability: Availability[];
  existingBookings: string[];
  creditsCents: number;
};

type Step = "offering" | "datetime" | "payment";

export function BookingFlow({
  creator,
  offerings,
  availability,
  existingBookings,
  creditsCents,
}: Props) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("offering");
  const [selectedOffering, setSelectedOffering] = useState<Offering | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [isGift, setIsGift] = useState(false);
  const [giftName, setGiftName] = useState("");
  const [giftEmail, setGiftEmail] = useState("");
  const [useCredits, setUseCredits] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Generate next 14 days
  const dates = useMemo(() => {
    const result: { date: string; label: string; weekday: number }[] = [];
    const availableDays = new Set(availability.map((a) => a.weekday));

    for (let i = 1; i <= 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const weekday = d.getDay();
      if (availableDays.has(weekday)) {
        result.push({
          date: d.toISOString().split("T")[0],
          label: d.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          }),
          weekday,
        });
      }
    }
    return result;
  }, [availability]);

  // Generate time slots for selected date
  const timeSlots = useMemo(() => {
    if (!selectedDate) return [];
    const d = new Date(selectedDate + "T00:00:00");
    const weekday = d.getDay();
    const windows = availability.filter((a) => a.weekday === weekday);
    const slots: string[] = [];
    const bookedSet = new Set(
      existingBookings.map((b) => new Date(b).toISOString())
    );

    for (const w of windows) {
      const [startH, startM] = w.start_time.split(":").map(Number);
      const [endH, endM] = w.end_time.split(":").map(Number);
      let h = startH;
      let m = startM;

      while (h < endH || (h === endH && m < endM)) {
        const timeStr = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
        const slotDate = new Date(`${selectedDate}T${timeStr}:00`);

        // Check not already booked
        if (!bookedSet.has(slotDate.toISOString())) {
          slots.push(timeStr);
        }

        m += 30;
        if (m >= 60) {
          h += 1;
          m = 0;
        }
      }
    }
    return slots;
  }, [selectedDate, availability, existingBookings]);

  const creditsToApply =
    useCredits && selectedOffering
      ? Math.min(creditsCents, selectedOffering.price_cents)
      : 0;
  const totalCents = selectedOffering
    ? selectedOffering.price_cents - creditsToApply
    : 0;

  async function handleCheckout() {
    if (!selectedOffering || !selectedDate || !selectedTime) return;
    setLoading(true);
    setError(null);

    try {
      const scheduledAt = new Date(
        `${selectedDate}T${selectedTime}:00`
      ).toISOString();

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          creatorId: creator.id,
          offeringId: selectedOffering.id,
          scheduledAt,
          isGift,
          giftName: isGift ? giftName : undefined,
          giftEmail: isGift ? giftEmail : undefined,
          useCredits,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      if (data.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else if (data.bookingId) {
        // Fully covered by credits
        router.push(`/app/book/success?booking=${data.bookingId}`);
      }
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6">
        {(["offering", "datetime", "payment"] as const).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <button
              onClick={() => {
                if (s === "offering") setStep("offering");
                if (s === "datetime" && selectedOffering) setStep("datetime");
                if (s === "payment" && selectedOffering && selectedDate && selectedTime) setStep("payment");
              }}
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                step === s
                  ? "bg-gold text-noir"
                  : "bg-surf-2 text-dim border border-line-soft"
              }`}
            >
              {i + 1}
            </button>
            {i < 2 && (
              <div className="w-8 h-px bg-line-soft" />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Step 1: Choose offering */}
      {step === "offering" && (
        <div>
          <h2 className="font-display text-xl font-semibold text-cream mb-4">
            Choose your call
          </h2>
          <div className="space-y-3">
            {offerings.map((o) => (
              <button
                key={o.id}
                onClick={() => {
                  setSelectedOffering(o);
                  setStep("datetime");
                }}
                className={`w-full flex items-center justify-between rounded-[14px] border p-4 text-left transition-all ${
                  selectedOffering?.id === o.id
                    ? "border-gold/40 bg-gold/5"
                    : "border-line-soft bg-surf/60 hover:border-line"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10">
                    {o.format === "video" ? (
                      <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9.75a2.25 2.25 0 002.25-2.25V7.5a2.25 2.25 0 00-2.25-2.25H4.5A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-cream capitalize">
                      {o.format} Call
                    </p>
                    <p className="text-xs text-dim">{o.duration_min} minutes</p>
                  </div>
                </div>
                <span className="text-lg font-display font-semibold text-cream">
                  ${(o.price_cents / 100).toFixed(0)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Pick date + time */}
      {step === "datetime" && selectedOffering && (
        <div>
          <h2 className="font-display text-xl font-semibold text-cream mb-1">
            Pick a date & time
          </h2>
          <p className="text-xs text-dim mb-5">
            {selectedOffering.format === "video" ? "Video" : "Voice"} call &middot; {selectedOffering.duration_min}min &middot; ${(selectedOffering.price_cents / 100).toFixed(0)}
          </p>

          {/* Date picker */}
          <div className="mb-5">
            <p className="text-xs font-medium text-dim mb-2">Date</p>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {dates.map((d) => (
                <button
                  key={d.date}
                  onClick={() => {
                    setSelectedDate(d.date);
                    setSelectedTime("");
                  }}
                  className={`flex-shrink-0 rounded-[12px] border px-4 py-3 text-center transition-all ${
                    selectedDate === d.date
                      ? "border-gold/40 bg-gold/10 text-gold"
                      : "border-line-soft bg-surf/60 text-dim hover:border-line"
                  }`}
                >
                  <p className="text-xs font-medium">{d.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Time slots */}
          {selectedDate && (
            <div className="mb-6">
              <p className="text-xs font-medium text-dim mb-2">Time</p>
              {timeSlots.length === 0 ? (
                <p className="text-xs text-dim-2">No available slots on this date</p>
              ) : (
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((t) => {
                    const [h, m] = t.split(":").map(Number);
                    const ampm = h >= 12 ? "PM" : "AM";
                    const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
                    return (
                      <button
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className={`rounded-[10px] border py-2 text-xs font-medium transition-all ${
                          selectedTime === t
                            ? "border-gold/40 bg-gold/10 text-gold"
                            : "border-line-soft bg-surf/60 text-dim hover:border-line"
                        }`}
                      >
                        {h12}:{String(m).padStart(2, "0")} {ampm}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => setStep("offering")}
              className="flex-1 rounded-[13px] border border-line-soft py-3 text-sm font-medium text-dim hover:text-cream transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => setStep("payment")}
              disabled={!selectedDate || !selectedTime}
              className="flex-1 rounded-[13px] py-3 text-sm font-semibold text-noir disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:brightness-110"
              style={{ background: "var(--grad-gold)" }}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === "payment" && selectedOffering && selectedDate && selectedTime && (
        <div>
          <h2 className="font-display text-xl font-semibold text-cream mb-5">
            Confirm & pay
          </h2>

          {/* Summary */}
          <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-cream">{creator.name}</span>
              <span className="text-xs text-dim capitalize">
                {selectedOffering.format} &middot; {selectedOffering.duration_min}min
              </span>
            </div>
            <div className="text-xs text-dim">
              {new Date(`${selectedDate}T${selectedTime}:00`).toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}{" "}
              at{" "}
              {(() => {
                const [h, m] = selectedTime.split(":").map(Number);
                const ampm = h >= 12 ? "PM" : "AM";
                const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
                return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
              })()}
            </div>
          </div>

          {/* Gift toggle */}
          <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 mb-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H4.5a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
                <span className="text-sm text-cream">Send as a gift</span>
              </div>
              <div
                className={`relative w-10 h-5 rounded-full transition-colors ${isGift ? "bg-gold" : "bg-surf-3"}`}
                onClick={() => setIsGift(!isGift)}
                role="switch"
                aria-checked={isGift}
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setIsGift(!isGift)}
              >
                <div
                  className={`absolute top-0.5 w-4 h-4 rounded-full bg-cream transition-transform ${isGift ? "translate-x-5" : "translate-x-0.5"}`}
                />
              </div>
            </label>

            {isGift && (
              <div className="mt-3 space-y-2 pt-3 border-t border-line-soft">
                <input
                  type="text"
                  placeholder="Recipient's name"
                  value={giftName}
                  onChange={(e) => setGiftName(e.target.value)}
                  className="w-full rounded-[10px] border border-line-soft bg-surf/80 px-3 py-2 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Recipient's email"
                  value={giftEmail}
                  onChange={(e) => setGiftEmail(e.target.value)}
                  className="w-full rounded-[10px] border border-line-soft bg-surf/80 px-3 py-2 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Credits */}
          {creditsCents > 0 && (
            <label className="flex items-center justify-between rounded-[14px] border border-line-soft bg-surf/60 p-4 mb-4 cursor-pointer">
              <div>
                <p className="text-sm text-cream">Apply credits</p>
                <p className="text-xs text-dim">
                  Balance: ${(creditsCents / 100).toFixed(2)}
                </p>
              </div>
              <input
                type="checkbox"
                checked={useCredits}
                onChange={(e) => setUseCredits(e.target.checked)}
                className="w-4 h-4 accent-gold"
              />
            </label>
          )}

          {/* Price breakdown */}
          <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 mb-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-dim">Subtotal</span>
              <span className="text-cream">${(selectedOffering.price_cents / 100).toFixed(2)}</span>
            </div>
            {creditsToApply > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-dim">Credits applied</span>
                <span className="text-green-400">-${(creditsToApply / 100).toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-medium pt-2 border-t border-line-soft">
              <span className="text-cream">Total</span>
              <span className="text-cream">${(totalCents / 100).toFixed(2)}</span>
            </div>
          </div>

          {/* Refund protection notice */}
          <div className="flex items-start gap-2 rounded-[12px] bg-gold/5 border border-gold/10 p-3 mb-6">
            <svg className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            <p className="text-[11px] text-dim leading-relaxed">
              <span className="font-medium text-gold">Refund protection included.</span>{" "}
              Full refund if the creator cancels or no-shows. Your money is always safe.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep("datetime")}
              className="flex-1 rounded-[13px] border border-line-soft py-3 text-sm font-medium text-dim hover:text-cream transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleCheckout}
              disabled={loading || (isGift && (!giftName || !giftEmail))}
              className="flex-1 rounded-[13px] py-3 text-sm font-semibold text-noir disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:brightness-110"
              style={{ background: "var(--grad-gold)" }}
            >
              {loading
                ? "Processing..."
                : totalCents === 0
                  ? "Book Now (Free)"
                  : `Pay $${(totalCents / 100).toFixed(0)}`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
