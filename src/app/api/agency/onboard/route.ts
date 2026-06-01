import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(100),
  defaultSplitPct: z.number().int().min(50).max(95),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    // Check existing
    const { data: existing } = await supabase.from("agencies").select("id").eq("user_id", user.id).single();
    if (existing) return NextResponse.json({ error: "Agency already exists" }, { status: 409 });

    const { error: createErr } = await supabase.from("agencies").insert({
      user_id: user.id,
      name: parsed.data.name,
      default_split_pct: parsed.data.defaultSplitPct,
    });

    if (createErr) return NextResponse.json({ error: createErr.message }, { status: 500 });

    await supabase.from("profiles").update({ role: "agency" }).eq("id", user.id);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Agency onboard error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
