import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import Stripe from "stripe";
import { z } from "zod";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
});

const schema = z.object({
  bookingId: z.string().uuid(),
  reason: z.string().min(1).max(500),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    const { bookingId, reason } = parsed.data;

    const { data: booking } = await supabase
      .from("bookings")
      .select("*")
      .eq("id", bookingId)
      .single();

    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });

    // Only the fan or the creator can request a refund
    const { data: creator } = await supabase
      .from("creators")
      .select("user_id")
      .eq("id", booking.creator_id)
      .single();

    const isFan = booking.fan_id === user.id;
    const isCreator = creator?.user_id === user.id;
    if (!isFan && !isCreator) {
      return NextResponse.json({ error: "Not authorized" }, { status: 403 });
    }

    // Only refund confirmed/completed bookings
    if (!["confirmed", "completed"].includes(booking.status)) {
      return NextResponse.json({ error: "Booking cannot be refunded in this state" }, { status: 400 });
    }

    // Process Stripe refund if payment exists
    if (booking.payment_intent_id) {
      try {
        await stripe.refunds.create({
          payment_intent: booking.payment_intent_id,
          reason: "requested_by_customer",
        });
      } catch (stripeErr) {
        console.error("Stripe refund error:", stripeErr);
        return NextResponse.json({ error: "Refund processing failed" }, { status: 500 });
      }
    }

    // Update booking
    await supabase.from("bookings").update({
      status: "refunded",
      refund_reason: reason,
      refunded_at: new Date().toISOString(),
      refund_amount_cents: booking.price_cents,
    }).eq("id", bookingId);

    return NextResponse.json({ refunded: true, amountCents: booking.price_cents });
  } catch (err) {
    console.error("Refund error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
