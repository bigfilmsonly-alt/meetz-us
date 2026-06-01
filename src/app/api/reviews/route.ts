import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  bookingId: z.string().uuid(),
  stars: z.number().int().min(1).max(5),
  note: z.string().max(1000).optional(),
  tipCents: z.number().int().min(0).max(50000).default(0),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { bookingId, stars, note, tipCents } = parsed.data;

    // Verify the booking belongs to this user and is completed
    const { data: booking } = await supabase
      .from("bookings")
      .select("id, fan_id, creator_id, status")
      .eq("id", bookingId)
      .eq("fan_id", user.id)
      .eq("status", "completed")
      .single();

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found or not completed" },
        { status: 404 }
      );
    }

    // Check for existing review
    const { data: existing } = await supabase
      .from("reviews")
      .select("id")
      .eq("booking_id", bookingId)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "Already reviewed this booking" },
        { status: 409 }
      );
    }

    // Create review
    const { data: review, error: reviewErr } = await supabase
      .from("reviews")
      .insert({
        booking_id: bookingId,
        fan_id: user.id,
        creator_id: booking.creator_id,
        stars,
        note: note ?? null,
        tip_cents: tipCents,
      })
      .select("id")
      .single();

    if (reviewErr) {
      return NextResponse.json({ error: "Failed to create review" }, { status: 500 });
    }

    return NextResponse.json({ reviewId: review.id });
  } catch (err) {
    console.error("Review error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
