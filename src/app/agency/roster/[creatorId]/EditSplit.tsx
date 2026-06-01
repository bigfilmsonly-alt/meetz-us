"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function EditSplit({ rosterId, currentSplit }: { rosterId: string; currentSplit: number }) {
  const [split, setSplit] = useState(currentSplit);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  async function handleSave() {
    setSaving(true);
    const supabase = createClient();
    await supabase.from("roster").update({ split_pct: split }).eq("id", rosterId);
    setSaving(false);
    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4">
      <p className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Edit Split</p>
      <div className="flex items-center gap-3 mb-3">
        <input
          type="range"
          min={50}
          max={95}
          step={5}
          value={split}
          onChange={(e) => { setSplit(parseInt(e.target.value)); setSaved(false); }}
          className="flex-1 accent-gold"
        />
        <div className="rounded-lg border border-line-soft bg-surf/80 px-3 py-1.5 text-sm text-cream min-w-[70px] text-center">
          {split}/{100 - split}
        </div>
      </div>
      <p className="text-[10px] text-dim-2 mb-3">Creator gets {split}%, agency gets {100 - split}%</p>
      <button
        onClick={handleSave}
        disabled={saving || split === currentSplit}
        className="w-full rounded-[12px] py-2 text-xs font-semibold text-noir disabled:opacity-30 hover:brightness-110"
        style={{ background: "var(--grad-gold)" }}
      >
        {saving ? "Saving..." : saved ? "Saved!" : "Update Split"}
      </button>
    </div>
  );
}
