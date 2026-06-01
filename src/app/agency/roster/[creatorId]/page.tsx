import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { EditSplit } from "./EditSplit";

type PageProps = { params: Promise<{ creatorId: string }> };

export default async function CreatorManagementPage(props: PageProps) {
  const { creatorId } = await props.params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: agency } = await supabase.from("agencies").select("id").eq("user_id", user.id).single();
  if (!agency) redirect("/onboarding/agency");

  const { data: rosterEntry } = await supabase
    .from("roster")
    .select("*")
    .eq("agency_id", agency.id)
    .eq("creator_id", creatorId)
    .single();

  if (!rosterEntry) notFound();

  const { data: creator } = await supabase
    .from("creators")
    .select("*")
    .eq("id", creatorId)
    .single();

  if (!creator) notFound();

  const name = creator.handle.split("-").map((w: string) => w[0].toUpperCase() + w.slice(1)).join(" ");

  // Stats
  const { data: earningsVal } = await supabase.rpc("get_creator_earnings", { p_creator_id: creatorId });
  const monthEarnings = (earningsVal as number) ?? 0;
  const creatorShare = Math.round(monthEarnings * rosterEntry.split_pct / 100);
  const agencyShare = monthEarnings - creatorShare;

  // Recent bookings
  const { data: recentBookings } = await supabase
    .from("bookings")
    .select("id, scheduled_at, status, price_cents, fan:profiles!bookings_fan_id_fkey(name)")
    .eq("creator_id", creatorId)
    .order("scheduled_at", { ascending: false })
    .limit(5);

  return (
    <main className="pt-6 px-5">
      <a href="/agency/roster" className="inline-flex items-center gap-1 text-xs text-dim hover:text-cream transition-colors mb-6">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        Back to Roster
      </a>

      {/* Creator header */}
      <div className="flex items-center gap-4 mb-6">
        <Avatar initials={creator.initials ?? "?"} gradient={creator.gradient ?? ""} size="lg" />
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <h1 className="font-display text-xl font-semibold text-cream">{name}</h1>
            {creator.identity_verified_at && <VerifiedBadge size="sm" />}
          </div>
          <p className="text-xs text-dim">{creator.headline}</p>
          <a href={`/c/${creator.handle}`} className="text-[10px] text-gold hover:underline">View public profile</a>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="rounded-[14px] border border-line-soft bg-surf/60 p-3 text-center">
          <span className="block font-display text-lg font-semibold text-cream">{creator.rating}</span>
          <span className="text-[9px] text-dim tracking-wide uppercase">Rating</span>
        </div>
        <div className="rounded-[14px] border border-line-soft bg-surf/60 p-3 text-center">
          <span className="block font-display text-lg font-semibold text-cream">{creator.review_count}</span>
          <span className="text-[9px] text-dim tracking-wide uppercase">Reviews</span>
        </div>
        <div className="rounded-[14px] border border-line-soft bg-surf/60 p-3 text-center">
          <span className="block font-display text-lg font-semibold text-cream">
            {creator.accepting_bookings ? "On" : "Off"}
          </span>
          <span className="text-[9px] text-dim tracking-wide uppercase">Bookable</span>
        </div>
      </div>

      {/* Earnings split */}
      <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5 mb-6">
        <p className="text-xs text-dim tracking-widest uppercase mb-2">This Month</p>
        <p className="font-display text-2xl font-semibold text-cream mb-3">${(monthEarnings / 100).toFixed(0)}</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[10px] bg-surf-2/60 p-2.5 text-center">
            <p className="text-sm font-medium text-cream">${(creatorShare / 100).toFixed(0)}</p>
            <p className="text-[9px] text-dim">Creator ({rosterEntry.split_pct}%)</p>
          </div>
          <div className="rounded-[10px] bg-gold/5 border border-gold/10 p-2.5 text-center">
            <p className="text-sm font-medium text-gold">${(agencyShare / 100).toFixed(0)}</p>
            <p className="text-[9px] text-dim">Agency ({100 - rosterEntry.split_pct}%)</p>
          </div>
        </div>
      </div>

      {/* Edit split */}
      <EditSplit rosterId={rosterEntry.id} currentSplit={rosterEntry.split_pct} />

      {/* Recent bookings */}
      <section className="mt-6">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Recent Bookings</h2>
        {(recentBookings ?? []).length === 0 ? (
          <p className="text-xs text-dim-2 text-center py-6">No bookings yet</p>
        ) : (
          <div className="space-y-2">
            {(recentBookings ?? []).map((b) => {
              const fan = (b.fan as unknown as { name: string }[])?.[0];
              const statusColors: Record<string, string> = {
                confirmed: "text-green-400", completed: "text-dim", requested: "text-gold",
                cancelled: "text-red-400", refunded: "text-red-400",
              };
              return (
                <div key={b.id} className="flex items-center justify-between rounded-[12px] border border-line-soft bg-surf/60 px-4 py-2.5">
                  <div>
                    <p className="text-xs text-cream">{fan?.name ?? "Fan"}</p>
                    <p className="text-[10px] text-dim-2">
                      {new Date(b.scheduled_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-cream">${(b.price_cents / 100).toFixed(0)}</p>
                    <p className={`text-[9px] capitalize ${statusColors[b.status] ?? "text-dim"}`}>{b.status}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
