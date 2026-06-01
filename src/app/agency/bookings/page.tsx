import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";

export default async function AgencyBookingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: agency } = await supabase.from("agencies").select("id").eq("user_id", user.id).single();
  if (!agency) redirect("/onboarding/agency");

  // Get roster creator IDs
  const { data: rosterData } = await supabase
    .from("roster")
    .select("creator_id")
    .eq("agency_id", agency.id)
    .eq("status", "active");

  const creatorIds = (rosterData ?? []).map((r) => r.creator_id);

  type Booking = {
    id: string; scheduled_at: string; status: string; price_cents: number;
    creator: { handle: string; gradient: string; initials: string }[];
    fan: { name: string }[];
    offering: { format: string; duration_min: number }[];
  };

  let bookings: Booking[] = [];
  if (creatorIds.length > 0) {
    const { data } = await supabase
      .from("bookings")
      .select(`
        id, scheduled_at, status, price_cents,
        creator:creators(handle, gradient, initials),
        fan:profiles!bookings_fan_id_fkey(name),
        offering:offerings(format, duration_min)
      `)
      .in("creator_id", creatorIds)
      .order("scheduled_at", { ascending: false })
      .limit(50);
    bookings = (data ?? []) as unknown as Booking[];
  }

  const statusColors: Record<string, string> = {
    confirmed: "text-green-400 bg-green-400/10 border-green-400/20",
    requested: "text-gold bg-gold/10 border-gold/20",
    completed: "text-dim bg-dim/10 border-dim/20",
    cancelled: "text-red-400 bg-red-400/10 border-red-400/20",
    refunded: "text-red-400 bg-red-400/10 border-red-400/20",
  };

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">Bookings</h1>

      {bookings.length === 0 ? (
        <div className="rounded-[16px] border border-line-soft bg-surf/60 p-10 text-center">
          <p className="text-sm text-dim">No bookings yet</p>
          <p className="text-xs text-dim-2 mt-1">Bookings across your roster will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => {
            const c = b.creator?.[0];
            const fan = b.fan?.[0];
            const offering = b.offering?.[0];
            const creatorName = c?.handle?.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ") ?? "Creator";
            return (
              <div key={b.id} className="rounded-[16px] border border-line-soft bg-surf/60 p-4">
                <div className="flex items-center gap-3 mb-2">
                  {c && <Avatar initials={c.initials} gradient={c.gradient} size="sm" />}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-cream truncate">{creatorName}</span>
                      <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-medium capitalize ${statusColors[b.status] ?? statusColors.requested}`}>
                        {b.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-dim">
                      {fan?.name ?? "Fan"} &middot; {offering?.format} {offering?.duration_min}min
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-medium text-cream">${(b.price_cents / 100).toFixed(0)}</p>
                    <p className="text-[10px] text-dim-2">
                      {new Date(b.scheduled_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
