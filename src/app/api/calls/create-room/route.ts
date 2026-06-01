import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { AccessToken } from "livekit-server-sdk";
import { z } from "zod";

const schema = z.object({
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

    const { bookingId } = parsed.data;

    // Fetch booking with creator info
    const { data: booking } = await supabase
      .from("bookings")
      .select(`
        *,
        creator:creators(id, user_id, handle),
        offering:offerings(format, duration_min)
      `)
      .eq("id", bookingId)
      .eq("status", "confirmed")
      .single();

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    // Verify participant
    const creatorArr = booking.creator as unknown as { id: string; user_id: string; handle: string }[];
    const creator = creatorArr[0];
    const isFan = booking.fan_id === user.id;
    const isCreator = creator?.user_id === user.id;

    if (!isFan && !isCreator) {
      return NextResponse.json({ error: "Not a participant" }, { status: 403 });
    }

    // Get or create call record
    let { data: call } = await supabase
      .from("calls")
      .select("*")
      .eq("booking_id", bookingId)
      .single();

    const roomId = `meetz-${bookingId}`;

    if (!call) {
      const { data: newCall, error: callErr } = await supabase
        .from("calls")
        .insert({ booking_id: bookingId, room_id: roomId })
        .select()
        .single();

      if (callErr) {
        return NextResponse.json({ error: "Failed to create call" }, { status: 500 });
      }
      call = newCall;
    }

    // Get user profile for display name
    const { data: profile } = await supabase
      .from("profiles")
      .select("name")
      .eq("id", user.id)
      .single();

    const participantName = profile?.name ?? (isFan ? "Fan" : "Creator");
    const participantIdentity = user.id;

    // Generate LiveKit token
    const at = new AccessToken(
      process.env.LIVEKIT_API_KEY,
      process.env.LIVEKIT_API_SECRET,
      {
        identity: participantIdentity,
        name: participantName,
        metadata: JSON.stringify({
          role: isFan ? "fan" : "creator",
          bookingId,
        }),
      }
    );

    at.addGrant({
      room: roomId,
      roomJoin: true,
      canPublish: true,
      canSubscribe: true,
    });

    const offeringArr = booking.offering as unknown as { format: string; duration_min: number }[];
    const offering = offeringArr[0];

    const token = await at.toJwt();

    return NextResponse.json({
      token,
      roomId,
      callId: call.id,
      wsUrl: process.env.LIVEKIT_URL ?? "",
      format: offering?.format ?? "voice",
      durationMin: offering?.duration_min ?? 15,
      role: isFan ? "fan" : "creator",
      consentFan: call.recording_consent_fan_at,
      consentCreator: call.recording_consent_creator_at,
    });
  } catch (err) {
    console.error("Create room error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
