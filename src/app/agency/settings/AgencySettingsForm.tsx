"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function AgencySettingsForm({
  agencyId,
  initialName,
  initialSplit,
}: {
  agencyId: string;
  initialName: string;
  initialSplit: number;
}) {
  const [name, setName] = useState(initialName);
  const [split, setSplit] = useState(initialSplit);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  async function handleSave() {
    setSaving(true);
    const supabase = createClient();
    await supabase.from("agencies").update({
      name,
      default_split_pct: split,
    }).eq("id", agencyId);
    setSaving(false);
    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="rounded-[16px] border border-line-soft bg-surf/60 p-4 space-y-4">
      <div>
        <label className="block text-[10px] text-dim mb-1">Agency Name</label>
        <input
          value={name}
          onChange={(e) => { setName(e.target.value); setSaved(false); }}
          className="w-full rounded-[10px] border border-line-soft bg-surf/80 px-3 py-2 text-sm text-cream focus:border-gold/40 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-[10px] text-dim mb-1">Default Creator Split (%)</label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={50}
            max={95}
            step={5}
            value={split}
            onChange={(e) => { setSplit(parseInt(e.target.value)); setSaved(false); }}
            className="flex-1 accent-gold"
          />
          <span className="text-sm text-cream min-w-[60px] text-center">{split}/{100 - split}</span>
        </div>
        <p className="text-[10px] text-dim-2 mt-1">Applied to new roster additions</p>
      </div>
      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full rounded-[12px] py-2.5 text-xs font-semibold text-noir disabled:opacity-50 hover:brightness-110"
        style={{ background: "var(--grad-gold)" }}
      >
        {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
      </button>
    </div>
  );
}
