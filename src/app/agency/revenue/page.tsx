import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AgencyRevenuePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: agency } = await supabase.from("agencies").select("*").eq("user_id", user.id).single();
  if (!agency) redirect("/onboarding/agency");

  // This month earnings by creator
  const { data: earningsRows } = await supabase.rpc("get_agency_earnings", { p_agency_id: agency.id });
  const earnings = (earningsRows ?? []) as { creator_id: string; total_cents: number; creator_share: number; agency_share: number }[];

  // Get creator names
  const creatorIds = earnings.map((e) => e.creator_id);
  let creatorsMap: Record<string, { handle: string; initials: string; gradient: string }> = {};
  if (creatorIds.length > 0) {
    const { data: creators } = await supabase
      .from("creators")
      .select("id, handle, initials, gradient")
      .in("id", creatorIds);
    for (const c of creators ?? []) {
      creatorsMap[c.id] = { handle: c.handle, initials: c.initials, gradient: c.gradient };
    }
  }

  const totalRevenue = earnings.reduce((s, e) => s + Number(e.total_cents), 0);
  const totalCreatorShare = earnings.reduce((s, e) => s + Number(e.creator_share), 0);
  const totalAgencyShare = earnings.reduce((s, e) => s + Number(e.agency_share), 0);

  // Payouts
  const { data: payouts } = await supabase
    .from("payouts")
    .select("*")
    .eq("payee_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10);

  const totalPaidOut = (payouts ?? [])
    .filter((p) => p.status === "completed")
    .reduce((s: number, p: { amount_cents: number }) => s + p.amount_cents, 0);

  const withdrawable = totalAgencyShare - totalPaidOut;

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">Revenue</h1>

      {/* Overview */}
      <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5 mb-4">
        <p className="text-xs text-dim tracking-widest uppercase mb-1">This Month</p>
        <p className="font-display text-3xl font-semibold text-cream mb-3">${(totalRevenue / 100).toFixed(0)}</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[10px] bg-surf-2/60 p-2.5 text-center">
            <p className="text-sm font-medium text-cream">${(totalCreatorShare / 100).toFixed(0)}</p>
            <p className="text-[9px] text-dim">Creator payouts</p>
          </div>
          <div className="rounded-[10px] bg-gold/5 border border-gold/10 p-2.5 text-center">
            <p className="text-sm font-medium text-gold">${(totalAgencyShare / 100).toFixed(0)}</p>
            <p className="text-[9px] text-dim">Agency earnings</p>
          </div>
        </div>
      </div>

      {/* Withdraw */}
      <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs text-dim">Withdrawable</p>
          <p className="font-display text-xl font-semibold text-cream">${(Math.max(0, withdrawable) / 100).toFixed(2)}</p>
        </div>
        <button
          disabled={withdrawable <= 0}
          className="w-full rounded-[12px] py-2.5 text-xs font-semibold text-noir disabled:opacity-30 hover:brightness-110"
          style={{ background: "var(--grad-gold)" }}
        >
          Withdraw
        </button>
      </div>

      {/* Per-creator breakdown */}
      <section className="mb-6">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Per-Creator Breakdown</h2>
        {earnings.length === 0 ? (
          <p className="text-xs text-dim-2 text-center py-6 rounded-[16px] border border-line-soft bg-surf/60">
            No completed bookings this month
          </p>
        ) : (
          <div className="space-y-2">
            {earnings.map((e) => {
              const c = creatorsMap[e.creator_id];
              const name = c?.handle?.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ") ?? "Creator";
              return (
                <div key={e.creator_id} className="flex items-center gap-3 rounded-[14px] border border-line-soft bg-surf/60 px-4 py-3">
                  {c && (
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-display font-semibold text-cream/90"
                      style={{ background: c.gradient }}
                    >
                      {c.initials}
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-sm text-cream">{name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-cream">${(Number(e.total_cents) / 100).toFixed(0)}</p>
                    <p className="text-[9px] text-gold">+${(Number(e.agency_share) / 100).toFixed(0)} agency</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Payout history */}
      {(payouts ?? []).length > 0 && (
        <section>
          <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Payout History</h2>
          <div className="space-y-2">
            {(payouts ?? []).map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-[12px] border border-line-soft bg-surf/60 px-4 py-3">
                <div>
                  <p className="text-sm text-cream">${(p.amount_cents / 100).toFixed(2)}</p>
                  <p className="text-[10px] text-dim-2">{new Date(p.created_at).toLocaleDateString()}</p>
                </div>
                <span className={`text-[10px] font-medium rounded-full px-2 py-0.5 border ${
                  p.status === "completed" ? "text-green-400 bg-green-400/10 border-green-400/20" : "text-gold bg-gold/10 border-gold/20"
                }`}>{p.status}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
