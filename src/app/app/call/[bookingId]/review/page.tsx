import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Avatar } from "@/components/ui/Avatar";
import { ReviewForm } from "./ReviewForm";

type PageProps = {
  params: Promise<{ bookingId: string }>;
};

export default async function ReviewPage(props: PageProps) {
  const { bookingId } = await props.params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: booking } = await supabase
    .from("bookings")
    .select(`
      id, fan_id, status,
      creator:creators(handle, headline, gradient, initials)
    `)
    .eq("id", bookingId)
    .eq("fan_id", user.id)
    .single();

  if (!booking || booking.status !== "completed") notFound();

  // Check if already reviewed
  const { data: existingReview } = await supabase
    .from("reviews")
    .select("id")
    .eq("booking_id", bookingId)
    .single();

  const creatorArr = booking.creator as unknown as {
    handle: string; headline: string; gradient: string; initials: string;
  }[];
  const creator = creatorArr[0];
  const creatorName = creator.handle
    .split("-")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

  if (existingReview) {
    return (
      <main className="min-h-dvh flex flex-col items-center justify-center px-5 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
          <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="font-display text-2xl font-semibold text-cream mb-2">
          Already reviewed
        </h1>
        <p className="text-sm text-dim mb-6">
          You&apos;ve already left a review for this call.
        </p>
        <a href="/app/calls" className="text-sm text-gold hover:underline">
          Back to Calls
        </a>
      </main>
    );
  }

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-5">
      <div className="w-full max-w-sm text-center">
        <Avatar
          initials={creator.initials}
          gradient={creator.gradient}
          size="lg"
          className="mx-auto mb-4"
        />
        <h1 className="font-display text-2xl font-semibold text-cream mb-1">
          How was your call?
        </h1>
        <p className="text-sm text-dim mb-8">
          Rate your experience with {creatorName}
        </p>

        <ReviewForm bookingId={bookingId} creatorName={creatorName} />
      </div>
    </main>
  );
}
