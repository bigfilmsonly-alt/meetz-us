import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  eventName: z.string(),
  eventId: z.string().optional(),
  customData: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(request: Request) {
  try {
    const pixelId = process.env.META_PIXEL_ID;
    const capiToken = process.env.META_CAPI_TOKEN;
    if (!pixelId || !capiToken) {
      return NextResponse.json({ skipped: true });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid" }, { status: 400 });

    const ip = request.headers.get("x-forwarded-for") ?? "";
    const ua = request.headers.get("user-agent") ?? "";

    const event = {
      event_name: parsed.data.eventName,
      event_time: Math.floor(Date.now() / 1000),
      event_id: parsed.data.eventId,
      action_source: "website",
      user_data: {
        client_ip_address: ip,
        client_user_agent: ua,
        ...(user?.email ? { em: [user.email] } : {}),
      },
      custom_data: parsed.data.customData,
    };

    const res = await fetch(
      `https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${capiToken}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: [event] }),
      }
    );

    const result = await res.json();
    return NextResponse.json({ sent: true, result });
  } catch (err) {
    console.error("CAPI error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
