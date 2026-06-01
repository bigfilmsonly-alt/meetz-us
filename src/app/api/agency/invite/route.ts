import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  agencyId: z.string().uuid(),
  handle: z.string().min(1),
  splitPct: z.number().int().min(50).max(95),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    // Verify agency ownership
    const { data: agency } = await supabase.from("agencies").select("id").eq("id", parsed.data.agencyId).eq("user_id", user.id).single();
    if (!agency) return NextResponse.json({ error: "Agency not found" }, { status: 404 });

    // Find creator by handle
    const { data: creator } = await supabase.from("creators").select("id").eq("handle", parsed.data.handle).single();
    if (!creator) return NextResponse.json({ error: "Creator not found. Check the handle." }, { status: 404 });

    // Check if already on roster
    const { data: existing } = await supabase.from("roster").select("id").eq("agency_id", agency.id).eq("creator_id", creator.id).single();
    if (existing) return NextResponse.json({ error: "Creator already on roster" }, { status: 409 });

    // Add to roster
    const { error: insertErr } = await supabase.from("roster").insert({
      agency_id: agency.id,
      creator_id: creator.id,
      split_pct: parsed.data.splitPct,
      status: "active",
    });

    if (insertErr) return NextResponse.json({ error: insertErr.message }, { status: 500 });

    // Link creator to agency
    await supabase.from("creators").update({ agency_id: agency.id }).eq("id", creator.id);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Invite error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
