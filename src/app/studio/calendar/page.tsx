import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { AvailabilityEditor } from "./AvailabilityEditor";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default async function CalendarPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: creator } = await supabase.from("creators").select("id").eq("user_id", user.id).single();
  if (!creator) redirect("/onboarding/creator");

  // Upcoming confirmed calls
  const { data: upcoming } = await supabase
    .from("bookings")
    .select(`
      id, scheduled_at,
      fan:profiles!bookings_fan_id_fkey(name),
      offering:offerings(format, duration_min)
    `)
    .eq("creator_id", creator.id)
    .eq("status", "confirmed")
    .gte("scheduled_at", new Date().toISOString())
    .order("scheduled_at", { ascending: true })
    .limit(20);

  // Current availability
  const { data: availability } = await supabase
    .from("availability")
    .select("*")
    .eq("creator_id", creator.id)
    .order("weekday");

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">Calendar</h1>

      {/* Upcoming calls */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Upcoming Calls</h2>
        {(upcoming ?? []).length === 0 ? (
          <p className="text-xs text-dim-2 text-center py-6 rounded-[16px] border border-line-soft bg-surf/60">
            No upcoming calls
          </p>
        ) : (
          <div className="space-y-2">
            {(upcoming ?? []).map((b) => {
              const fan = (b.fan as unknown as { name: string }[])?.[0];
              const offering = (b.offering as unknown as { format: string; duration_min: number }[])?.[0];
              const date = new Date(b.scheduled_at);
              return (
                <div key={b.id} className="flex items-center justify-between rounded-[14px] border border-line-soft bg-surf/60 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-cream">{fan?.name ?? "Fan"}</p>
                    <p className="text-[10px] text-dim capitalize">
                      {offering?.format} &middot; {offering?.duration_min}min
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-cream">{date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
                    <p className="text-[10px] text-dim-2">{date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Availability editor */}
      <section>
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Availability</h2>
        <p className="text-xs text-dim-2 mb-4">Set when fans can book you.</p>
        <AvailabilityEditor
          creatorId={creator.id}
          initialSlots={(availability ?? []).map((a) => ({
            id: a.id,
            weekday: a.weekday,
            startTime: a.start_time,
            endTime: a.end_time,
          }))}
          dayNames={DAYS}
        />
      </section>
    </main>
  );
}
