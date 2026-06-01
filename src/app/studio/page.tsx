import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { AcceptingToggle } from "./AcceptingToggle";

export default async function StudioDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: creator } = await supabase
    .from("creators")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (!creator) redirect("/onboarding/creator");

  // This month earnings
  const { data: earningsData } = await supabase.rpc("get_creator_earnings", {
    p_creator_id: creator.id,
  });
  const monthEarnings = (earningsData as number) ?? 0;

  // Pending requests
  const { count: pendingCount } = await supabase
    .from("bookings")
    .select("*", { count: "exact", head: true })
    .eq("creator_id", creator.id)
    .eq("status", "requested");

  // Next upcoming call
  const { data: nextBooking } = await supabase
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
    .limit(1)
    .single();

  // Completed this month
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);
  const { count: completedCount } = await supabase
    .from("bookings")
    .select("*", { count: "exact", head: true })
    .eq("creator_id", creator.id)
    .eq("status", "completed")
    .gte("scheduled_at", startOfMonth.toISOString());

  const creatorName = creator.handle
    .split("-")
    .map((w: string) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <main className="pt-6 px-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs text-dim tracking-wide uppercase mb-0.5">Creator Studio</p>
          <h1 className="font-display text-2xl font-semibold text-cream tracking-tight">
            {creatorName}
          </h1>
        </div>
        <Avatar initials={creator.initials ?? "?"} gradient={creator.gradient ?? ""} size="md" />
      </div>

      {/* Accepting toggle */}
      <AcceptingToggle creatorId={creator.id} initialValue={creator.accepting_bookings} />

      {/* Earnings card */}
      <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5 mb-4">
        <p className="text-xs text-dim tracking-widest uppercase mb-1">This Month</p>
        <p className="font-display text-4xl font-semibold text-cream">
          ${(monthEarnings / 100).toLocaleString("en-US", { minimumFractionDigits: 0 })}
        </p>
        <p className="text-xs text-dim mt-1">
          {completedCount ?? 0} calls completed
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <a href="/studio/requests" className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center hover:border-line transition-colors">
          <span className="block font-display text-2xl font-semibold text-cream">{pendingCount ?? 0}</span>
          <span className="text-[10px] text-dim tracking-wide uppercase">Pending</span>
        </a>
        <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center">
          <span className="block font-display text-2xl font-semibold text-cream">{creator.rating}</span>
          <span className="text-[10px] text-dim tracking-wide uppercase">Rating</span>
        </div>
        <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center">
          <span className="block font-display text-2xl font-semibold text-cream">{creator.review_count}</span>
          <span className="text-[10px] text-dim tracking-wide uppercase">Reviews</span>
        </div>
      </div>

      {/* Next up */}
      <div className="mb-6">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Next Up</h2>
        {nextBooking ? (
          <div className="rounded-[16px] border border-line-soft bg-surf/60 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-cream">
                {(nextBooking.fan as unknown as { name: string }[])?.[0]?.name ?? "Fan"}
              </span>
              <span className="text-xs text-dim capitalize">
                {(nextBooking.offering as unknown as { format: string }[])?.[0]?.format} &middot; {(nextBooking.offering as unknown as { duration_min: number }[])?.[0]?.duration_min}min
              </span>
            </div>
            <p className="text-xs text-dim-2">
              {new Date(nextBooking.scheduled_at).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} at{" "}
              {new Date(nextBooking.scheduled_at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
            </p>
            <a
              href={`/app/call/${nextBooking.id}`}
              className="mt-3 block rounded-[12px] py-2 text-center text-xs font-semibold text-noir hover:brightness-110"
              style={{ background: "var(--grad-gold)" }}
            >
              Join Call
            </a>
          </div>
        ) : (
          <div className="rounded-[16px] border border-line-soft bg-surf/60 p-6 text-center">
            <p className="text-xs text-dim-2">No upcoming calls</p>
          </div>
        )}
      </div>

      {/* Quick actions */}
      <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Quick Actions</h2>
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Availability", href: "/studio/calendar", icon: "cal" },
          { label: "Payouts", href: "/studio/profile#payouts", icon: "pay" },
          { label: "Edit Rates", href: "/studio/profile#rates", icon: "rate" },
        ].map((a) => (
          <a key={a.href} href={a.href} className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center hover:border-line transition-colors">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-gold/10">
              <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                {a.icon === "cal" && <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />}
                {a.icon === "pay" && <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />}
                {a.icon === "rate" && <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
              </svg>
            </div>
            <span className="text-[10px] text-dim tracking-wide">{a.label}</span>
          </a>
        ))}
      </div>
    </main>
  );
}
