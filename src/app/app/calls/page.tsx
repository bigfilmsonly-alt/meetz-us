import { createClient } from "@/lib/supabase/server";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { GhostButton } from "@/components/ui/GhostButton";

type Booking = {
  id: string;
  scheduled_at: string;
  status: string;
  price_cents: number;
  is_gift: boolean;
  creator: {
    handle: string;
    headline: string | null;
    gradient: string | null;
    initials: string | null;
  };
  offering: {
    format: string;
    duration_min: number;
  };
};

export default async function CallsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let bookings: Booking[] = [];
  if (user) {
    const { data } = await supabase
      .from("bookings")
      .select(`
        id, scheduled_at, status, price_cents, is_gift,
        creator:creators(handle, headline, gradient, initials),
        offering:offerings(format, duration_min)
      `)
      .eq("fan_id", user.id)
      .order("scheduled_at", { ascending: true });
    bookings = (data ?? []) as unknown as Booking[];
  }

  const now = new Date();
  const upcoming = bookings.filter(
    (b) =>
      new Date(b.scheduled_at) >= now &&
      (b.status === "confirmed" || b.status === "requested")
  );
  const past = bookings.filter(
    (b) =>
      new Date(b.scheduled_at) < now || b.status === "completed" || b.status === "cancelled" || b.status === "refunded"
  );

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">
        Calls
      </h1>

      {/* Upcoming */}
      <section className="mb-10">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-4">
          Upcoming
        </h2>

        {upcoming.length === 0 ? (
          <div className="rounded-[16px] border border-line-soft bg-surf/60 p-8 text-center">
            <p className="text-dim text-sm">No upcoming calls</p>
            <p className="text-dim-2 text-xs mt-1 mb-4">
              Browse creators and book your first call
            </p>
            <Button href="/app/explore" size="sm">
              Explore Creators
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {upcoming.map((b) => (
              <BookingCard key={b.id} booking={b} variant="upcoming" />
            ))}
          </div>
        )}
      </section>

      {/* Past */}
      <section>
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-4">
          Past
        </h2>

        {past.length === 0 ? (
          <p className="text-dim-2 text-xs text-center py-8">
            Your completed calls will appear here
          </p>
        ) : (
          <div className="space-y-3">
            {past.map((b) => (
              <BookingCard key={b.id} booking={b} variant="past" />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function BookingCard({
  booking,
  variant,
}: {
  booking: Booking;
  variant: "upcoming" | "past";
}) {
  const date = new Date(booking.scheduled_at);
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const formattedTime = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  const statusColors: Record<string, string> = {
    confirmed: "text-green-400 bg-green-400/10 border-green-400/20",
    requested: "text-gold bg-gold/10 border-gold/20",
    completed: "text-dim bg-dim/10 border-dim/20",
    cancelled: "text-red-400 bg-red-400/10 border-red-400/20",
    refunded: "text-red-400 bg-red-400/10 border-red-400/20",
  };

  return (
    <div className="rounded-[16px] border border-line-soft bg-surf/60 p-4">
      <div className="flex items-start gap-3">
        <Avatar
          initials={booking.creator?.initials ?? "?"}
          gradient={booking.creator?.gradient ?? "linear-gradient(135deg, #333 0%, #222 100%)"}
          size="md"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <a
              href={`/c/${booking.creator?.handle}`}
              className="text-sm font-medium text-cream hover:text-gold transition-colors truncate"
            >
              {booking.creator?.headline?.split("&")[0]?.trim() ?? "Creator"}
            </a>
            <span
              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-medium capitalize ${statusColors[booking.status] ?? statusColors.requested}`}
            >
              {booking.status}
            </span>
          </div>
          <p className="text-xs text-dim">
            {booking.offering?.format === "video" ? "Video" : "Voice"} call &middot; {booking.offering?.duration_min}min
          </p>
          <p className="text-xs text-dim-2 mt-0.5">
            {formattedDate} at {formattedTime}
          </p>
        </div>
        <span className="text-sm font-medium text-cream whitespace-nowrap">
          ${(booking.price_cents / 100).toFixed(0)}
        </span>
      </div>

      {variant === "upcoming" && booking.status === "confirmed" && (
        <div className="flex gap-2 mt-3 pt-3 border-t border-line-soft">
          <Button href={`/app/call/${booking.id}`} size="sm" className="flex-1">
            Join Call
          </Button>
          <GhostButton href={`/app/messages`} size="sm" className="flex-1">
            Message
          </GhostButton>
        </div>
      )}

      {variant === "past" && booking.status === "completed" && (
        <div className="flex gap-2 mt-3 pt-3 border-t border-line-soft">
          <GhostButton href={`/c/${booking.creator?.handle}`} size="sm" className="flex-1">
            Book Again
          </GhostButton>
        </div>
      )}
    </div>
  );
}
