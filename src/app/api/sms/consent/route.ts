import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  action: z.enum(["opt_in", "opt_out", "stop", "help"]),
  phone: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    const { action, phone } = parsed.data;
    const ip = request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip") ?? "";
    const ua = request.headers.get("user-agent") ?? "";

    // Log consent action
    await supabase.from("sms_consent_log").insert({
      user_id: user.id,
      action,
      ip_address: ip,
      user_agent: ua,
    });

    // Update profile
    if (action === "opt_in") {
      await supabase.from("profiles").update({
        sms_consent_at: new Date().toISOString(),
        phone: phone ?? null,
      }).eq("id", user.id);
    } else if (action === "opt_out" || action === "stop") {
      await supabase.from("profiles").update({
        sms_consent_at: null,
      }).eq("id", user.id);
    }

    return NextResponse.json({ success: true, action });
  } catch (err) {
    console.error("SMS consent error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
