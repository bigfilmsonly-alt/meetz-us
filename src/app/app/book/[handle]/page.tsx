import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { BookingFlow } from "./BookingFlow";

type PageProps = {
  params: Promise<{ handle: string }>;
};

export default async function BookPage(props: PageProps) {
  const { handle } = await props.params;
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/signin?redirect=/app/book/${handle}`);

  const { data: creator } = await supabase
    .from("creators")
    .select("*, offerings(*)")
    .eq("handle", handle)
    .eq("status", "active")
    .single();

  if (!creator) notFound();

  const { data: availability } = await supabase
    .from("availability")
    .select("*")
    .eq("creator_id", creator.id)
    .order("weekday");

  const { data: credits } = await supabase
    .from("credits")
    .select("balance_cents")
    .eq("user_id", user.id)
    .single();

  // Get existing bookings for this creator to block taken slots
  const { data: existingBookings } = await supabase
    .from("bookings")
    .select("scheduled_at, offering_id")
    .eq("creator_id", creator.id)
    .in("status", ["requested", "confirmed"])
    .gte("scheduled_at", new Date().toISOString());

  return (
    <main className="pt-6 px-5 pb-8">
      {/* Back */}
      <a
        href={`/c/${handle}`}
        className="inline-flex items-center gap-1 text-xs text-dim hover:text-cream transition-colors mb-6"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        Back to profile
      </a>

      {/* Creator header */}
      <div className="flex items-center gap-3 mb-6">
        <Avatar
          initials={creator.initials ?? "?"}
          gradient={creator.gradient ?? ""}
          size="md"
        />
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="text-base font-medium text-cream">
              Book with {creator.handle.split("-").map((w: string) => w[0].toUpperCase() + w.slice(1)).join(" ")}
            </h1>
            {creator.identity_verified_at && <VerifiedBadge size="sm" />}
          </div>
          <p className="text-xs text-dim">{creator.headline}</p>
        </div>
      </div>

      <BookingFlow
        creator={{
          id: creator.id,
          handle: creator.handle,
          name: creator.handle.split("-").map((w: string) => w[0].toUpperCase() + w.slice(1)).join(" "),
        }}
        offerings={creator.offerings.filter((o: { active: boolean }) => o.active)}
        availability={availability ?? []}
        existingBookings={(existingBookings ?? []).map((b: { scheduled_at: string }) => b.scheduled_at)}
        creditsCents={credits?.balance_cents ?? 0}
      />
    </main>
  );
}
