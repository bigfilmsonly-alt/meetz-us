import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  type: z.enum(["export", "delete", "access"]),
  notes: z.string().max(1000).optional(),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    // Check for existing pending request
    const { data: existing } = await supabase
      .from("data_requests")
      .select("id")
      .eq("user_id", user.id)
      .eq("type", parsed.data.type)
      .eq("status", "pending")
      .single();

    if (existing) {
      return NextResponse.json({ error: "A request of this type is already pending" }, { status: 409 });
    }

    const { data: req, error: insertErr } = await supabase
      .from("data_requests")
      .insert({
        user_id: user.id,
        type: parsed.data.type,
        notes: parsed.data.notes ?? null,
      })
      .select("id")
      .single();

    if (insertErr) return NextResponse.json({ error: "Failed to create request" }, { status: 500 });

    return NextResponse.json({ requestId: req.id, type: parsed.data.type });
  } catch (err) {
    console.error("Data request error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
