import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createServerClient } from "@supabase/ssr";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
});

export async function POST(request: Request) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("Webhook signature verification failed:", message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Use service role for webhook processing
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  );

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const meta = session.metadata;

    if (!meta?.fan_id || !meta?.creator_id || !meta?.offering_id) {
      return NextResponse.json({ received: true });
    }

    // Create booking
    const { error } = await supabase.from("bookings").insert({
      fan_id: meta.fan_id,
      creator_id: meta.creator_id,
      offering_id: meta.offering_id,
      scheduled_at: meta.scheduled_at,
      status: "confirmed",
      price_cents: session.amount_total ?? 0,
      is_gift: meta.is_gift === "true",
      gift_recipient_email: meta.gift_email || null,
      gift_recipient_name: meta.gift_name || null,
      checkout_session_id: session.id,
      payment_intent_id:
        typeof session.payment_intent === "string"
          ? session.payment_intent
          : null,
    });

    if (error) {
      console.error("Failed to create booking:", error);
      return NextResponse.json({ error: "DB error" }, { status: 500 });
    }

    // Deduct credits if used
    const creditsApplied = parseInt(meta.credits_applied || "0", 10);
    if (creditsApplied > 0) {
      await supabase.rpc("deduct_credits", {
        p_user_id: meta.fan_id,
        p_amount: creditsApplied,
      });
    }
  }

  return NextResponse.json({ received: true });
}
