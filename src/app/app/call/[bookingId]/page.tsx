import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CallExperience } from "./CallExperience";

type PageProps = {
  params: Promise<{ bookingId: string }>;
};

export default async function CallPage(props: PageProps) {
  const { bookingId } = await props.params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/signin?redirect=/app/call/${bookingId}`);

  const { data: booking } = await supabase
    .from("bookings")
    .select(`
      id, fan_id, status, scheduled_at, price_cents,
      creator:creators(id, user_id, handle, headline, gradient, initials),
      offering:offerings(format, duration_min)
    `)
    .eq("id", bookingId)
    .single();

  if (!booking) notFound();

  const creatorArr = booking.creator as unknown as {
    id: string; user_id: string; handle: string;
    headline: string; gradient: string; initials: string;
  }[];
  const creator = creatorArr[0];
  const offeringArr = booking.offering as unknown as { format: string; duration_min: number }[];
  const offering = offeringArr[0];

  const isFan = booking.fan_id === user.id;
  const isCreator = creator?.user_id === user.id;
  if (!isFan && !isCreator) notFound();

  const { data: profile } = await supabase
    .from("profiles")
    .select("name")
    .eq("id", user.id)
    .single();

  return (
    <CallExperience
      bookingId={booking.id}
      bookingStatus={booking.status}
      scheduledAt={booking.scheduled_at}
      creator={{
        handle: creator.handle,
        headline: creator.headline,
        gradient: creator.gradient,
        initials: creator.initials,
      }}
      offering={{
        format: offering.format as "voice" | "video",
        durationMin: offering.duration_min,
      }}
      role={isFan ? "fan" : "creator"}
      userName={profile?.name ?? "Participant"}
    />
  );
}
