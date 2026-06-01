import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const sendSchema = z.object({
  threadId: z.string().uuid().optional(),
  creatorId: z.string().uuid().optional(),
  body: z.string().min(1).max(5000),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = sendSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    let threadId = parsed.data.threadId;

    // Create thread if needed
    if (!threadId && parsed.data.creatorId) {
      // Check if thread already exists
      const { data: existing } = await supabase
        .from("threads")
        .select("id")
        .eq("fan_id", user.id)
        .eq("creator_id", parsed.data.creatorId)
        .single();

      if (existing) {
        threadId = existing.id;
      } else {
        const { data: newThread, error: threadErr } = await supabase
          .from("threads")
          .insert({
            fan_id: user.id,
            creator_id: parsed.data.creatorId,
          })
          .select("id")
          .single();

        if (threadErr) {
          return NextResponse.json({ error: "Failed to create thread" }, { status: 500 });
        }
        threadId = newThread.id;
      }
    }

    if (!threadId) {
      return NextResponse.json({ error: "Thread or creator required" }, { status: 400 });
    }

    // Insert message
    const { data: message, error: msgErr } = await supabase
      .from("messages")
      .insert({
        thread_id: threadId,
        sender_id: user.id,
        body: parsed.data.body,
      })
      .select("id, created_at")
      .single();

    if (msgErr) {
      return NextResponse.json({ error: "Failed to send" }, { status: 500 });
    }

    return NextResponse.json({ messageId: message.id, threadId });
  } catch (err) {
    console.error("Message error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
