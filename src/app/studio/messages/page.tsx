import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";

export default async function StudioMessagesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: creator } = await supabase.from("creators").select("id").eq("user_id", user.id).single();
  if (!creator) redirect("/onboarding/creator");

  const { data: rawThreads } = await supabase
    .from("threads")
    .select(`
      id, fan_id, last_message_at,
      fan:profiles!threads_fan_id_fkey(name)
    `)
    .eq("creator_id", creator.id)
    .order("last_message_at", { ascending: false });

  type Thread = {
    id: string;
    fan_id: string;
    last_message_at: string;
    fanName: string;
    lastMessage: string | null;
    unread: boolean;
  };

  const threads: Thread[] = [];
  for (const t of (rawThreads ?? []) as unknown as {
    id: string; fan_id: string; last_message_at: string;
    fan: { name: string }[];
  }[]) {
    const { data: lastMsg } = await supabase
      .from("messages")
      .select("body, sender_id, read_at")
      .eq("thread_id", t.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    threads.push({
      id: t.id,
      fan_id: t.fan_id,
      last_message_at: t.last_message_at,
      fanName: t.fan?.[0]?.name ?? "Fan",
      lastMessage: lastMsg?.body ?? null,
      unread: !!lastMsg && !lastMsg.read_at && lastMsg.sender_id !== user.id,
    });
  }

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">Messages</h1>

      {threads.length === 0 ? (
        <div className="rounded-[16px] border border-line-soft bg-surf/60 p-12 text-center">
          <p className="text-sm text-dim">No messages yet</p>
          <p className="text-xs text-dim-2 mt-1">Fan messages will appear here.</p>
        </div>
      ) : (
        <div className="divide-y divide-line-soft rounded-[18px] border border-line-soft overflow-hidden">
          {threads.map((thread) => {
            const initials = thread.fanName.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
            return (
              <a
                key={thread.id}
                href={`/app/messages/${thread.id}`}
                className="flex items-center gap-3 px-4 py-4 hover:bg-surf-2/30 transition-colors"
              >
                <Avatar
                  initials={initials}
                  gradient="linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)"
                  size="md"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className={`text-sm font-medium truncate ${thread.unread ? "text-cream" : "text-dim"}`}>
                      {thread.fanName}
                    </span>
                    <span className="text-[10px] text-dim-2 ml-2">
                      {new Date(thread.last_message_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                  <p className={`text-xs truncate ${thread.unread ? "text-cream/80" : "text-dim-2"}`}>
                    {thread.lastMessage ?? "No messages"}
                  </p>
                </div>
                {thread.unread && <div className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />}
              </a>
            );
          })}
        </div>
      )}
    </main>
  );
}
