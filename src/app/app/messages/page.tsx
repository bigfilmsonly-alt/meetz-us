import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";

type Thread = {
  id: string;
  fan_id: string;
  last_message_at: string;
  creator: {
    id: string;
    handle: string;
    headline: string | null;
    gradient: string | null;
    initials: string | null;
    user_id: string;
  };
  last_message: {
    body: string;
    sender_id: string;
    read_at: string | null;
  } | null;
};

export default async function MessagesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  // Fetch threads with last message
  const { data: rawThreads } = await supabase
    .from("threads")
    .select(`
      id, fan_id, last_message_at,
      creator:creators(id, handle, headline, gradient, initials, user_id)
    `)
    .order("last_message_at", { ascending: false });

  const threads: Thread[] = [];
  for (const t of (rawThreads ?? []) as unknown as {
    id: string; fan_id: string; last_message_at: string;
    creator: { id: string; handle: string; headline: string | null; gradient: string | null; initials: string | null; user_id: string }[];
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
      creator: t.creator[0],
      last_message: lastMsg,
    });
  }

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">
        Messages
      </h1>

      {threads.length === 0 ? (
        <div className="rounded-[16px] border border-line-soft bg-surf/60 p-12 text-center">
          <svg
            className="mx-auto w-12 h-12 text-dim-2/40 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
            />
          </svg>
          <p className="text-sm text-dim">No messages yet</p>
          <p className="text-xs text-dim-2 mt-1">
            Start a conversation from a creator&apos;s profile.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-line-soft rounded-[18px] border border-line-soft overflow-hidden">
          {threads.map((thread) => {
            const isFan = thread.fan_id === user.id;
            const creatorName = thread.creator.handle
              .split("-")
              .map((w) => w[0].toUpperCase() + w.slice(1))
              .join(" ");
            const isUnread =
              thread.last_message &&
              !thread.last_message.read_at &&
              thread.last_message.sender_id !== user.id;
            const time = new Date(thread.last_message_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            });

            return (
              <a
                key={thread.id}
                href={`/app/messages/${thread.id}`}
                className="flex items-center gap-3 px-4 py-4 hover:bg-surf-2/30 transition-colors"
              >
                <Avatar
                  initials={isFan ? (thread.creator.initials ?? "?") : "F"}
                  gradient={thread.creator.gradient ?? "linear-gradient(135deg, #333, #222)"}
                  size="md"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className={`text-sm font-medium truncate ${isUnread ? "text-cream" : "text-dim"}`}>
                      {isFan ? creatorName : "Fan"}
                    </span>
                    <span className="text-[10px] text-dim-2 ml-2 flex-shrink-0">{time}</span>
                  </div>
                  <p className={`text-xs truncate ${isUnread ? "text-cream/80" : "text-dim-2"}`}>
                    {thread.last_message
                      ? thread.last_message.body
                      : "No messages yet"}
                  </p>
                </div>
                {isUnread && (
                  <div className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                )}
              </a>
            );
          })}
        </div>
      )}
    </main>
  );
}
