"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function RequestActions({ bookingId }: { bookingId: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleAction(status: "confirmed" | "cancelled") {
    setLoading(true);
    const supabase = createClient();
    await supabase.from("bookings").update({ status }).eq("id", bookingId);
    router.refresh();
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => handleAction("confirmed")}
        disabled={loading}
        className="flex-1 rounded-[12px] py-2 text-xs font-semibold text-noir disabled:opacity-50 hover:brightness-110"
        style={{ background: "var(--grad-gold)" }}
      >
        Accept
      </button>
      <button
        onClick={() => handleAction("cancelled")}
        disabled={loading}
        className="flex-1 rounded-[12px] border border-line-soft py-2 text-xs font-medium text-dim hover:text-cream hover:border-line disabled:opacity-50"
      >
        Decline
      </button>
    </div>
  );
}
