import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { InviteCreatorForm } from "./InviteCreatorForm";

export default async function RosterPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: agency } = await supabase.from("agencies").select("*").eq("user_id", user.id).single();
  if (!agency) redirect("/onboarding/agency");

  const { data: roster } = await supabase
    .from("roster")
    .select("*, creators(id, handle, headline, rating, review_count, gradient, initials, accepting_bookings)")
    .eq("agency_id", agency.id)
    .order("created_at", { ascending: false });

  const entries = (roster ?? []) as unknown as {
    id: string; split_pct: number; status: string; invite_email: string | null;
    creators: { id: string; handle: string; headline: string; rating: number; review_count: number; gradient: string; initials: string; accepting_bookings: boolean }[];
  }[];

  return (
    <main className="pt-6 px-5">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl font-semibold text-cream tracking-tight">Roster</h1>
        <span className="text-xs text-dim">{entries.length} creator{entries.length !== 1 ? "s" : ""}</span>
      </div>

      {/* Invite */}
      <InviteCreatorForm agencyId={agency.id} defaultSplit={agency.default_split_pct} />

      {/* Roster list */}
      <div className="space-y-3 mt-6">
        {entries.length === 0 ? (
          <div className="rounded-[16px] border border-line-soft bg-surf/60 p-10 text-center">
            <p className="text-sm text-dim">No creators on your roster yet</p>
            <p className="text-xs text-dim-2 mt-1">Invite creators using their handle above.</p>
          </div>
        ) : (
          entries.map((entry) => {
            const c = entry.creators?.[0];
            if (!c) return null;
            const name = c.handle.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
            const statusColors: Record<string, string> = {
              active: "text-green-400 bg-green-400/10 border-green-400/20",
              invited: "text-gold bg-gold/10 border-gold/20",
              paused: "text-dim bg-dim/10 border-dim/20",
              removed: "text-red-400 bg-red-400/10 border-red-400/20",
            };
            return (
              <a
                key={entry.id}
                href={`/agency/roster/${c.id}`}
                className="flex items-center gap-3 rounded-[16px] border border-line-soft bg-surf/60 p-4 hover:border-line transition-colors"
              >
                <Avatar initials={c.initials} gradient={c.gradient} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium text-cream truncate">{name}</span>
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-medium capitalize ${statusColors[entry.status] ?? statusColors.invited}`}>
                      {entry.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-dim truncate">{c.headline}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-cream">{entry.split_pct}/{100 - entry.split_pct}</p>
                  <p className="text-[9px] text-dim-2">split</p>
                </div>
                <svg className="w-4 h-4 text-dim-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </a>
            );
          })
        )}
      </div>
    </main>
  );
}
