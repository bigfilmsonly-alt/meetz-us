"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Offering = {
  id: string;
  format: "voice" | "video";
  durationMin: number;
  priceCents: number;
};

export function RatesEditor({
  creatorId,
  initialOfferings,
}: {
  creatorId: string;
  initialOfferings: Offering[];
}) {
  const [offerings, setOfferings] = useState(initialOfferings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  function updateOffering(index: number, field: keyof Offering, value: string | number) {
    setOfferings(offerings.map((o, i) => (i === index ? { ...o, [field]: value } : o)));
  }

  function addOffering() {
    setOfferings([...offerings, { id: `new-${Date.now()}`, format: "video", durationMin: 15, priceCents: 5000 }]);
  }

  function removeOffering(index: number) {
    setOfferings(offerings.filter((_, i) => i !== index));
  }

  async function handleSave() {
    setSaving(true);
    setSaved(false);

    const res = await fetch("/api/creator/rates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        offerings: offerings.map((o) => ({
          format: o.format,
          durationMin: o.durationMin,
          priceCents: o.priceCents,
        })),
      }),
    });

    setSaving(false);
    if (res.ok) {
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 2000);
    }
  }

  return (
    <div>
      <div className="space-y-3 mb-4">
        {offerings.map((o, i) => (
          <div key={o.id} className="rounded-[14px] border border-line-soft bg-surf/60 p-4">
            <div className="flex items-center justify-between mb-3">
              <select
                value={o.format}
                onChange={(e) => updateOffering(i, "format", e.target.value)}
                className="rounded-lg border border-line-soft bg-surf/80 px-2 py-1 text-sm text-cream focus:border-gold/40 focus:outline-none"
              >
                <option value="video">Video</option>
                <option value="voice">Voice</option>
              </select>
              <button onClick={() => removeOffering(i)} className="text-dim-2 hover:text-red-400 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-dim mb-1">Duration</label>
                <select
                  value={o.durationMin}
                  onChange={(e) => updateOffering(i, "durationMin", parseInt(e.target.value))}
                  className="w-full rounded-lg border border-line-soft bg-surf/80 px-2 py-1.5 text-sm text-cream focus:border-gold/40 focus:outline-none"
                >
                  {[15, 30, 45, 60].map((d) => <option key={d} value={d}>{d} min</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-dim mb-1">Price ($)</label>
                <input
                  type="number"
                  min={5}
                  max={1000}
                  value={o.priceCents / 100}
                  onChange={(e) => updateOffering(i, "priceCents", Math.round(parseFloat(e.target.value || "0") * 100))}
                  className="w-full rounded-lg border border-line-soft bg-surf/80 px-2 py-1.5 text-sm text-cream focus:border-gold/40 focus:outline-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addOffering}
        className="w-full rounded-[12px] border border-dashed border-line py-2.5 text-xs text-dim hover:text-cream hover:border-gold/30 transition-colors mb-4"
      >
        + Add Offering
      </button>

      <button
        onClick={handleSave}
        disabled={saving || offerings.length === 0}
        className="w-full rounded-[13px] py-2.5 text-sm font-semibold text-noir disabled:opacity-30 hover:brightness-110"
        style={{ background: "var(--grad-gold)" }}
      >
        {saving ? "Saving..." : saved ? "Saved!" : "Save Rates"}
      </button>
    </div>
  );
}
