import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { RequestActions } from "./RequestActions";

export default async function RequestsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: creator } = await supabase.from("creators").select("id").eq("user_id", user.id).single();
  if (!creator) redirect("/onboarding/creator");

  const { data: requests } = await supabase
    .from("bookings")
    .select(`
      id, scheduled_at, price_cents, status, is_gift, created_at,
      fan:profiles!bookings_fan_id_fkey(name),
      offering:offerings(format, duration_min)
    `)
    .eq("creator_id", creator.id)
    .in("status", ["requested", "confirmed"])
    .order("created_at", { ascending: false });

  const pending = (requests ?? []).filter((r) => r.status === "requested");
  const confirmed = (requests ?? []).filter((r) => r.status === "confirmed");

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">Requests</h1>

      {/* Pending */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">
          Pending ({pending.length})
        </h2>
        {pending.length === 0 ? (
          <div className="rounded-[16px] border border-line-soft bg-surf/60 p-8 text-center">
            <p className="text-xs text-dim-2">No pending requests</p>
          </div>
        ) : (
          <div className="space-y-3">
            {pending.map((r) => {
              const fan = (r.fan as unknown as { name: string }[])?.[0];
              const offering = (r.offering as unknown as { format: string; duration_min: number }[])?.[0];
              return (
                <div key={r.id} className="rounded-[16px] border border-gold/20 bg-gold/5 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-cream">{fan?.name ?? "Fan"}</span>
                    <span className="text-sm font-medium text-cream">${(r.price_cents / 100).toFixed(0)}</span>
                  </div>
                  <p className="text-xs text-dim mb-1 capitalize">
                    {offering?.format} call &middot; {offering?.duration_min}min
                    {r.is_gift && " &middot; Gift"}
                  </p>
                  <p className="text-xs text-dim-2 mb-3">
                    {new Date(r.scheduled_at).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} at{" "}
                    {new Date(r.scheduled_at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                  </p>
                  <RequestActions bookingId={r.id} />
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Confirmed */}
      <section>
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">
          Confirmed ({confirmed.length})
        </h2>
        {confirmed.length === 0 ? (
          <p className="text-xs text-dim-2 text-center py-6">No confirmed bookings</p>
        ) : (
          <div className="space-y-3">
            {confirmed.map((r) => {
              const fan = (r.fan as unknown as { name: string }[])?.[0];
              const offering = (r.offering as unknown as { format: string; duration_min: number }[])?.[0];
              return (
                <div key={r.id} className="rounded-[16px] border border-line-soft bg-surf/60 p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-cream">{fan?.name ?? "Fan"}</span>
                    <span className="inline-flex items-center rounded-full bg-green-400/10 border border-green-400/20 px-2 py-0.5 text-[9px] text-green-400 font-medium">
                      Confirmed
                    </span>
                  </div>
                  <p className="text-xs text-dim capitalize">
                    {offering?.format} &middot; {offering?.duration_min}min &middot; ${(r.price_cents / 100).toFixed(0)}
                  </p>
                  <p className="text-xs text-dim-2 mt-0.5">
                    {new Date(r.scheduled_at).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} at{" "}
                    {new Date(r.scheduled_at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
