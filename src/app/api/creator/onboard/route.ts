import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  handle: z.string().min(3).max(50).regex(/^[a-z0-9-]+$/),
  headline: z.string().min(5).max(100),
  category: z.string().min(1),
  city: z.string().optional(),
  bio: z.string().max(1000).optional(),
  quote: z.string().max(200).optional(),
  languages: z.array(z.string()).default(["English"]),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request", details: parsed.error.flatten() }, { status: 400 });
    }

    const { handle, headline, category, city, bio, quote, languages } = parsed.data;

    // Check handle uniqueness
    const { data: existing } = await supabase
      .from("creators")
      .select("id")
      .eq("handle", handle)
      .single();

    if (existing) {
      return NextResponse.json({ error: "Handle already taken" }, { status: 409 });
    }

    // Get user's name for initials
    const { data: profile } = await supabase
      .from("profiles")
      .select("name")
      .eq("id", user.id)
      .single();

    const name = profile?.name ?? "";
    const initials = name
      .split(" ")
      .map((w: string) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || handle.slice(0, 2).toUpperCase();

    // Random gradient
    const gradients = [
      "linear-gradient(135deg, #2D1B0E 0%, #4A2E1A 50%, #1A0F08 100%)",
      "linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)",
      "linear-gradient(135deg, #2D0A0A 0%, #4A1A1A 50%, #1A0808 100%)",
      "linear-gradient(135deg, #0A2D1B 0%, #1A4A2E 50%, #081A0F 100%)",
      "linear-gradient(135deg, #1B0E2D 0%, #2E1A4A 50%, #0F081A 100%)",
    ];
    const gradient = gradients[Math.floor(Math.random() * gradients.length)];

    const { error: createErr } = await supabase.from("creators").insert({
      user_id: user.id,
      handle,
      headline,
      category,
      city: city ?? null,
      bio: bio ?? null,
      quote: quote ?? null,
      languages,
      initials,
      gradient,
      status: "active",
      identity_verified_at: new Date().toISOString(), // In production: set after Stripe Identity
    });

    if (createErr) {
      return NextResponse.json({ error: createErr.message }, { status: 500 });
    }

    // Update profile role
    await supabase.from("profiles").update({ role: "creator" }).eq("id", user.id);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Onboard error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
