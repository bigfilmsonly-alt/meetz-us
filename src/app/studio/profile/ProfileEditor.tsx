"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type Props = {
  creatorId: string;
  initial: {
    headline: string;
    bio: string;
    quote: string;
    city: string;
    languages: string;
  };
};

export function ProfileEditor({ creatorId, initial }: Props) {
  const [headline, setHeadline] = useState(initial.headline);
  const [bio, setBio] = useState(initial.bio);
  const [quote, setQuote] = useState(initial.quote);
  const [city, setCity] = useState(initial.city);
  const [languages, setLanguages] = useState(initial.languages);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    const supabase = createClient();
    await supabase.from("creators").update({
      headline,
      bio,
      quote,
      city,
      languages: languages.split(",").map((l) => l.trim()).filter(Boolean),
    }).eq("id", creatorId);

    setSaving(false);
    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-[10px] text-dim mb-1">Headline</label>
        <input
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          className="w-full rounded-[12px] border border-line-soft bg-surf/80 px-3 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none"
          maxLength={100}
        />
      </div>
      <div>
        <label className="block text-[10px] text-dim mb-1">Bio</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={4}
          className="w-full rounded-[12px] border border-line-soft bg-surf/80 px-3 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none resize-none"
          maxLength={1000}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] text-dim mb-1">Quote</label>
          <input
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className="w-full rounded-[12px] border border-line-soft bg-surf/80 px-3 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[10px] text-dim mb-1">City</label>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-[12px] border border-line-soft bg-surf/80 px-3 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none"
          />
        </div>
      </div>
      <div>
        <label className="block text-[10px] text-dim mb-1">Languages (comma-separated)</label>
        <input
          value={languages}
          onChange={(e) => setLanguages(e.target.value)}
          className="w-full rounded-[12px] border border-line-soft bg-surf/80 px-3 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none"
        />
      </div>
      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full rounded-[13px] py-2.5 text-sm font-semibold text-noir disabled:opacity-50 hover:brightness-110"
        style={{ background: "var(--grad-gold)" }}
      >
        {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
      </button>
    </div>
  );
}
