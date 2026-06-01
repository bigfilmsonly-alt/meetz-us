import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  callId: z.string().uuid(),
  bookingId: z.string().uuid(),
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
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const { callId, bookingId } = parsed.data;

    // End the call
    const { data: call } = await supabase
      .from("calls")
      .select("started_at")
      .eq("id", callId)
      .single();

    const now = new Date();
    const startedAt = call?.started_at ? new Date(call.started_at) : now;
    const durationSeconds = Math.round((now.getTime() - startedAt.getTime()) / 1000);

    await supabase
      .from("calls")
      .update({
        ended_at: now.toISOString(),
        duration_seconds: durationSeconds,
      })
      .eq("id", callId);

    // Mark booking as completed
    await supabase
      .from("bookings")
      .update({ status: "completed" })
      .eq("id", bookingId);

    return NextResponse.json({ ended: true, durationSeconds });
  } catch (err) {
    console.error("End call error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
