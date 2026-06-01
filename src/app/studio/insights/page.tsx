import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function InsightsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: creator } = await supabase.from("creators").select("*").eq("user_id", user.id).single();
  if (!creator) redirect("/onboarding/creator");

  // Monthly earnings for last 6 months
  const months: { label: string; cents: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const start = new Date();
    start.setMonth(start.getMonth() - i, 1);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setMonth(end.getMonth() + 1);

    const { data: earnings } = await supabase.rpc("get_creator_earnings", {
      p_creator_id: creator.id,
      p_start: start.toISOString(),
      p_end: end.toISOString(),
    });

    months.push({
      label: start.toLocaleDateString("en-US", { month: "short" }),
      cents: (earnings as number) ?? 0,
    });
  }

  const maxCents = Math.max(...months.map((m) => m.cents), 1);

  // Offering breakdown
  const { data: offeringStats } = await supabase
    .from("bookings")
    .select("offering_id, price_cents, offerings(format, duration_min)")
    .eq("creator_id", creator.id)
    .eq("status", "completed");

  const byOffering: Record<string, { label: string; count: number; revenue: number }> = {};
  for (const b of offeringStats ?? []) {
    const o = (b.offerings as unknown as { format: string; duration_min: number }[])?.[0];
    const key = `${o?.format}-${o?.duration_min}`;
    if (!byOffering[key]) {
      byOffering[key] = { label: `${o?.format} ${o?.duration_min}min`, count: 0, revenue: 0 };
    }
    byOffering[key].count++;
    byOffering[key].revenue += b.price_cents;
  }

  // Booking conversion (requests that became confirmed or completed vs total)
  const { count: totalRequests } = await supabase
    .from("bookings")
    .select("*", { count: "exact", head: true })
    .eq("creator_id", creator.id);

  const { count: completedBookings } = await supabase
    .from("bookings")
    .select("*", { count: "exact", head: true })
    .eq("creator_id", creator.id)
    .in("status", ["confirmed", "completed"]);

  const conversionRate = totalRequests ? Math.round(((completedBookings ?? 0) / totalRequests) * 100) : 0;

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">Insights</h1>

      {/* Earnings chart */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-4">Earnings Trend</h2>
        <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5">
          <div className="flex items-end gap-2 h-32">
            {months.map((m) => (
              <div key={m.label} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] text-dim-2">${(m.cents / 100).toFixed(0)}</span>
                <div
                  className="w-full rounded-t-md bg-gold/30"
                  style={{ height: `${Math.max((m.cents / maxCents) * 100, 4)}%` }}
                />
                <span className="text-[9px] text-dim">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center">
          <span className="block font-display text-2xl font-semibold text-cream">{creator.profile_views}</span>
          <span className="text-[10px] text-dim tracking-wide uppercase">Profile Views</span>
        </div>
        <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center">
          <span className="block font-display text-2xl font-semibold text-cream">{conversionRate}%</span>
          <span className="text-[10px] text-dim tracking-wide uppercase">Booking Rate</span>
        </div>
        <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center">
          <span className="block font-display text-2xl font-semibold text-cream">{creator.rating}</span>
          <span className="text-[10px] text-dim tracking-wide uppercase">Avg Rating</span>
        </div>
      </div>

      {/* By offering */}
      <section>
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">By Offering</h2>
        {Object.keys(byOffering).length === 0 ? (
          <p className="text-xs text-dim-2 text-center py-6 rounded-[16px] border border-line-soft bg-surf/60">
            No completed bookings yet
          </p>
        ) : (
          <div className="space-y-2">
            {Object.values(byOffering).map((o) => (
              <div key={o.label} className="flex items-center justify-between rounded-[14px] border border-line-soft bg-surf/60 px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-cream capitalize">{o.label}</p>
                  <p className="text-[10px] text-dim">{o.count} bookings</p>
                </div>
                <span className="text-sm font-medium text-cream">${(o.revenue / 100).toFixed(0)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
