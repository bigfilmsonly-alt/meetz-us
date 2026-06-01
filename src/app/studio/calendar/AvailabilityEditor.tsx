"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type Slot = { id: string; weekday: number; startTime: string; endTime: string };

export function AvailabilityEditor({
  creatorId,
  initialSlots,
  dayNames,
}: {
  creatorId: string;
  initialSlots: Slot[];
  dayNames: string[];
}) {
  const [slots, setSlots] = useState(initialSlots);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  function toggleDay(weekday: number) {
    const existing = slots.filter((s) => s.weekday === weekday);
    if (existing.length > 0) {
      setSlots(slots.filter((s) => s.weekday !== weekday));
    } else {
      setSlots([...slots, { id: `new-${weekday}`, weekday, startTime: "10:00:00", endTime: "18:00:00" }]);
    }
  }

  function updateSlot(weekday: number, field: "startTime" | "endTime", value: string) {
    setSlots(slots.map((s) => (s.weekday === weekday ? { ...s, [field]: value + ":00" } : s)));
  }

  async function handleSave() {
    setSaving(true);
    const supabase = createClient();

    // Delete all existing
    await supabase.from("availability").delete().eq("creator_id", creatorId);

    // Insert new
    if (slots.length > 0) {
      await supabase.from("availability").insert(
        slots.map((s) => ({
          creator_id: creatorId,
          weekday: s.weekday,
          start_time: s.startTime,
          end_time: s.endTime,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }))
      );
    }

    setSaving(false);
    router.refresh();
  }

  const activeDays = new Set(slots.map((s) => s.weekday));

  return (
    <div>
      <div className="space-y-2 mb-5">
        {dayNames.map((name, i) => {
          const active = activeDays.has(i);
          const slot = slots.find((s) => s.weekday === i);
          return (
            <div key={i} className={`rounded-[14px] border p-3 transition-colors ${active ? "border-gold/20 bg-gold/5" : "border-line-soft bg-surf/60"}`}>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => toggleDay(i)}
                  className="flex items-center gap-2"
                >
                  <div className={`h-4 w-4 rounded border flex items-center justify-center ${active ? "bg-gold border-gold" : "border-dim-2"}`}>
                    {active && (
                      <svg className="w-3 h-3 text-noir" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    )}
                  </div>
                  <span className={`text-sm ${active ? "text-cream font-medium" : "text-dim"}`}>{name}</span>
                </button>

                {active && slot && (
                  <div className="flex items-center gap-1.5 text-xs">
                    <input
                      type="time"
                      value={slot.startTime.slice(0, 5)}
                      onChange={(e) => updateSlot(i, "startTime", e.target.value)}
                      className="rounded-lg border border-line-soft bg-surf/80 px-2 py-1 text-xs text-cream focus:border-gold/40 focus:outline-none"
                    />
                    <span className="text-dim-2">to</span>
                    <input
                      type="time"
                      value={slot.endTime.slice(0, 5)}
                      onChange={(e) => updateSlot(i, "endTime", e.target.value)}
                      className="rounded-lg border border-line-soft bg-surf/80 px-2 py-1 text-xs text-cream focus:border-gold/40 focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full rounded-[13px] py-3 text-sm font-semibold text-noir disabled:opacity-50 hover:brightness-110"
        style={{ background: "var(--grad-gold)" }}
      >
        {saving ? "Saving..." : "Save Availability"}
      </button>
    </div>
  );
}
