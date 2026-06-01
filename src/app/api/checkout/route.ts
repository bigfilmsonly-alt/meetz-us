import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
});

const checkoutSchema = z.object({
  creatorId: z.string().uuid(),
  offeringId: z.string().uuid(),
  scheduledAt: z.string().datetime(),
  isGift: z.boolean().default(false),
  giftName: z.string().optional(),
  giftEmail: z.string().email().optional(),
  useCredits: z.boolean().default(false),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { creatorId, offeringId, scheduledAt, isGift, giftName, giftEmail, useCredits } = parsed.data;

    // Fetch offering
    const { data: offering } = await supabase
      .from("offerings")
      .select("*")
      .eq("id", offeringId)
      .eq("creator_id", creatorId)
      .eq("active", true)
      .single();

    if (!offering) {
      return NextResponse.json({ error: "Offering not found" }, { status: 404 });
    }

    // Fetch creator for name
    const { data: creator } = await supabase
      .from("creators")
      .select("handle, headline")
      .eq("id", creatorId)
      .single();

    if (!creator) {
      return NextResponse.json({ error: "Creator not found" }, { status: 404 });
    }

    let creditsCents = 0;
    if (useCredits) {
      const { data: credits } = await supabase
        .from("credits")
        .select("balance_cents")
        .eq("user_id", user.id)
        .single();
      creditsCents = Math.min(credits?.balance_cents ?? 0, offering.price_cents);
    }

    const chargeAmount = offering.price_cents - creditsCents;

    // If fully covered by credits
    if (chargeAmount <= 0) {
      const { data: booking, error: bookingError } = await supabase
        .from("bookings")
        .insert({
          fan_id: user.id,
          creator_id: creatorId,
          offering_id: offeringId,
          scheduled_at: scheduledAt,
          status: "confirmed",
          price_cents: offering.price_cents,
          is_gift: isGift,
          gift_recipient_email: giftEmail ?? null,
          gift_recipient_name: giftName ?? null,
        })
        .select("id")
        .single();

      if (bookingError) {
        return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
      }

      // Deduct credits
      if (creditsCents > 0) {
        await supabase.rpc("deduct_credits", {
          p_user_id: user.id,
          p_amount: creditsCents,
        });
      }

      return NextResponse.json({ bookingId: booking.id });
    }

    // Create Stripe Checkout session
    const creatorName = creator.handle
      .split("-")
      .map((w: string) => w[0].toUpperCase() + w.slice(1))
      .join(" ");

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: user.email ?? undefined,
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: chargeAmount,
            product_data: {
              name: `${offering.format === "video" ? "Video" : "Voice"} Call with ${creatorName}`,
              description: `${offering.duration_min} minutes — ${creatorName}`,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        fan_id: user.id,
        creator_id: creatorId,
        offering_id: offeringId,
        scheduled_at: scheduledAt,
        is_gift: isGift ? "true" : "false",
        gift_name: giftName ?? "",
        gift_email: giftEmail ?? "",
        credits_applied: String(creditsCents),
      },
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/app/book/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/app/book/${creator.handle}`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
