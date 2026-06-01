import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  callId: z.string().uuid(),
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

    // Determine role
    const { data: call } = await supabase
      .from("calls")
      .select(`
        *,
        booking:bookings(fan_id, creator_id,
          creator:creators(user_id)
        )
      `)
      .eq("id", parsed.data.callId)
      .single();

    if (!call) {
      return NextResponse.json({ error: "Call not found" }, { status: 404 });
    }

    const booking = (call.booking as unknown as {
      fan_id: string;
      creator_id: string;
      creator: { user_id: string }[];
    }[])[0];

    const isFan = booking.fan_id === user.id;
    const isCreator = booking.creator[0]?.user_id === user.id;

    if (!isFan && !isCreator) {
      return NextResponse.json({ error: "Not a participant" }, { status: 403 });
    }

    const field = isFan ? "recording_consent_fan_at" : "recording_consent_creator_at";
    await supabase
      .from("calls")
      .update({ [field]: new Date().toISOString() })
      .eq("id", parsed.data.callId);

    return NextResponse.json({ consented: true, role: isFan ? "fan" : "creator" });
  } catch (err) {
    console.error("Consent error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
