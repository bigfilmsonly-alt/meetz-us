"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function AcceptingToggle({ creatorId, initialValue }: { creatorId: string; initialValue: boolean }) {
  const [accepting, setAccepting] = useState(initialValue);

  async function toggle() {
    const next = !accepting;
    setAccepting(next);
    const supabase = createClient();
    await supabase.from("creators").update({ accepting_bookings: next }).eq("id", creatorId);
  }

  return (
    <div className="flex items-center justify-between rounded-[14px] border border-line-soft bg-surf/60 px-4 py-3 mb-4">
      <div className="flex items-center gap-2">
        <div className={`h-2 w-2 rounded-full ${accepting ? "bg-green-400" : "bg-dim-2"}`} />
        <span className="text-sm text-cream">
          {accepting ? "Accepting bookings" : "Not accepting bookings"}
        </span>
      </div>
      <button
        onClick={toggle}
        className={`relative w-10 h-5 rounded-full transition-colors ${accepting ? "bg-gold" : "bg-surf-3"}`}
        role="switch"
        aria-checked={accepting}
        aria-label="Toggle accepting bookings"
      >
        <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-cream transition-transform ${accepting ? "translate-x-5" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}
