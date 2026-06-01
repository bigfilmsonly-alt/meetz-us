import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  offerings: z.array(
    z.object({
      format: z.enum(["voice", "video"]),
      durationMin: z.number().int().min(5).max(120),
      priceCents: z.number().int().min(100).max(100000),
    })
  ).min(1),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    // Get creator
    const { data: creator } = await supabase
      .from("creators")
      .select("id")
      .eq("user_id", user.id)
      .single();

    if (!creator) {
      return NextResponse.json({ error: "Creator not found" }, { status: 404 });
    }

    // Delete existing offerings and insert new ones
    await supabase.from("offerings").delete().eq("creator_id", creator.id);

    const { error: insertErr } = await supabase.from("offerings").insert(
      parsed.data.offerings.map((o) => ({
        creator_id: creator.id,
        format: o.format,
        duration_min: o.durationMin,
        price_cents: o.priceCents,
      }))
    );

    if (insertErr) {
      return NextResponse.json({ error: insertErr.message }, { status: 500 });
    }

    // Add default availability (Mon-Fri 10-18) if none exists
    const { data: existingAvail } = await supabase
      .from("availability")
      .select("id")
      .eq("creator_id", creator.id)
      .limit(1);

    if (!existingAvail?.length) {
      await supabase.from("availability").insert(
        [1, 2, 3, 4, 5].map((day) => ({
          creator_id: creator.id,
          weekday: day,
          start_time: "10:00",
          end_time: "18:00",
          timezone: "America/New_York",
        }))
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Rates error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
