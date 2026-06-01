import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AgencyOverview() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: agency } = await supabase.from("agencies").select("*").eq("user_id", user.id).single();
  if (!agency) redirect("/onboarding/agency");

  // Roster stats
  const { data: rosterData } = await supabase
    .from("roster")
    .select("creator_id, split_pct, status, creators(handle, rating, review_count, gradient, initials)")
    .eq("agency_id", agency.id)
    .eq("status", "active");

  const activeCreators = rosterData ?? [];

  // Earnings
  const { data: earningsRows } = await supabase.rpc("get_agency_earnings", { p_agency_id: agency.id });
  const earnings = (earningsRows ?? []) as { creator_id: string; total_cents: number; creator_share: number; agency_share: number }[];
  const totalRevenue = earnings.reduce((s, e) => s + Number(e.total_cents), 0);
  const totalAgencyShare = earnings.reduce((s, e) => s + Number(e.agency_share), 0);

  // All-roster bookings count
  const creatorIds = activeCreators.map((r) => (r as unknown as { creator_id: string }).creator_id);
  let totalBookings = 0;
  if (creatorIds.length > 0) {
    const { count } = await supabase
      .from("bookings")
      .select("*", { count: "exact", head: true })
      .in("creator_id", creatorIds)
      .in("status", ["confirmed", "completed"]);
    totalBookings = count ?? 0;
  }

  // Average rating
  const avgRating = activeCreators.length > 0
    ? (activeCreators.reduce((s, r) => {
        const c = (r as unknown as { creators: { rating: number }[] }).creators?.[0];
        return s + (c?.rating ?? 0);
      }, 0) / activeCreators.length).toFixed(1)
    : "0";

  // Top performer
  const topPerformer = earnings.length > 0
    ? earnings.reduce((best, e) => Number(e.total_cents) > Number(best.total_cents) ? e : best, earnings[0])
    : null;
  const topCreator = topPerformer
    ? activeCreators.find((r) => (r as unknown as { creator_id: string }).creator_id === topPerformer.creator_id)
    : null;
  const topCreatorData = topCreator ? (topCreator as unknown as { creators: { handle: string; initials: string; gradient: string }[] }).creators?.[0] : null;

  // Revenue trend (last 6 months)
  const months: { label: string; cents: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const start = new Date(); start.setMonth(start.getMonth() - i, 1); start.setHours(0, 0, 0, 0);
    const end = new Date(start); end.setMonth(end.getMonth() + 1);
    const { data: monthRows } = await supabase.rpc("get_agency_earnings", {
      p_agency_id: agency.id,
      p_start: start.toISOString(),
      p_end: end.toISOString(),
    });
    const mEarnings = (monthRows ?? []) as { agency_share: number }[];
    months.push({
      label: start.toLocaleDateString("en-US", { month: "short" }),
      cents: mEarnings.reduce((s, e) => s + Number(e.agency_share), 0),
    });
  }
  const maxCents = Math.max(...months.map((m) => m.cents), 1);

  return (
    <main className="pt-6 px-5">
      <div className="mb-6">
        <p className="text-xs text-dim tracking-wide uppercase mb-0.5">Agency Console</p>
        <h1 className="font-display text-2xl font-semibold text-cream tracking-tight">{agency.name}</h1>
      </div>

      {/* Revenue card */}
      <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5 mb-4">
        <p className="text-xs text-dim tracking-widest uppercase mb-1">Roster Revenue (This Month)</p>
        <p className="font-display text-4xl font-semibold text-cream">${(totalRevenue / 100).toLocaleString()}</p>
        <p className="text-xs text-dim mt-1">Agency share: ${(totalAgencyShare / 100).toLocaleString()}</p>
      </div>

      {/* Revenue trend */}
      <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5 mb-4">
        <p className="text-xs text-dim tracking-widest uppercase mb-3">Revenue Trend</p>
        <div className="flex items-end gap-2 h-24">
          {months.map((m) => (
            <div key={m.label} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[8px] text-dim-2">${(m.cents / 100).toFixed(0)}</span>
              <div className="w-full rounded-t-md bg-gold/30" style={{ height: `${Math.max((m.cents / maxCents) * 100, 4)}%` }} />
              <span className="text-[9px] text-dim">{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {[
          { value: String(totalBookings), label: "Bookings" },
          { value: String(activeCreators.length), label: "Active" },
          { value: avgRating, label: "Avg Rating" },
          { value: `${agency.default_split_pct}/${100 - agency.default_split_pct}`, label: "Split" },
        ].map((s) => (
          <div key={s.label} className="rounded-[12px] border border-line-soft bg-surf/60 p-3 text-center">
            <span className="block font-display text-lg font-semibold text-cream">{s.value}</span>
            <span className="text-[9px] text-dim tracking-wide uppercase">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Top performer */}
      {topCreatorData && topPerformer && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Top Performer</h2>
          <div className="rounded-[16px] border border-gold/20 bg-gold/5 p-4 flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-display font-semibold text-cream/90"
              style={{ background: topCreatorData.gradient }}
            >
              {topCreatorData.initials}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-cream capitalize">
                {topCreatorData.handle.replace(/-/g, " ")}
              </p>
              <p className="text-[10px] text-dim">${(Number(topPerformer.total_cents) / 100).toLocaleString()} revenue</p>
            </div>
            <a href={`/agency/roster/${topPerformer.creator_id}`} className="text-xs text-gold hover:underline">View</a>
          </div>
        </div>
      )}

      {/* Quick actions */}
      <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-3">
        <a href="/agency/roster" className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center hover:border-line transition-colors">
          <span className="text-sm text-cream">Manage Roster</span>
        </a>
        <a href="/agency/revenue" className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center hover:border-line transition-colors">
          <span className="text-sm text-cream">View Revenue</span>
        </a>
      </div>
    </main>
  );
}
