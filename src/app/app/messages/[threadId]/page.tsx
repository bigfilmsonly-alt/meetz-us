import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Avatar } from "@/components/ui/Avatar";
import { MessageComposer } from "./MessageComposer";

type PageProps = {
  params: Promise<{ threadId: string }>;
};

export default async function ThreadPage(props: PageProps) {
  const { threadId } = await props.params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: thread } = await supabase
    .from("threads")
    .select(`
      id, fan_id,
      creator:creators(id, handle, headline, gradient, initials, user_id)
    `)
    .eq("id", threadId)
    .single();

  if (!thread) notFound();

  const creatorArr = thread.creator as unknown as {
    id: string; handle: string; headline: string;
    gradient: string; initials: string; user_id: string;
  }[];
  const creator = creatorArr[0];
  const isFan = thread.fan_id === user.id;
  const isCreator = creator?.user_id === user.id;
  if (!isFan && !isCreator) notFound();

  const creatorName = creator.handle
    .split("-")
    .map((w: string) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

  // Fetch messages
  const { data: messages } = await supabase
    .from("messages")
    .select("id, sender_id, body, read_at, created_at")
    .eq("thread_id", threadId)
    .order("created_at", { ascending: true });

  // Mark unread messages as read
  const unreadIds = (messages ?? [])
    .filter((m) => !m.read_at && m.sender_id !== user.id)
    .map((m) => m.id);

  if (unreadIds.length > 0) {
    await supabase
      .from("messages")
      .update({ read_at: new Date().toISOString() })
      .in("id", unreadIds);
  }

  return (
    <main className="flex flex-col h-dvh">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-line-soft">
        <a href="/app/messages" className="text-dim hover:text-cream transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </a>
        <Avatar
          initials={isFan ? creator.initials : "F"}
          gradient={creator.gradient}
          size="sm"
        />
        <div>
          <p className="text-sm font-medium text-cream">{isFan ? creatorName : "Fan"}</p>
          <p className="text-[10px] text-dim">{creator.headline}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 pb-24">
        {(messages ?? []).length === 0 ? (
          <p className="text-xs text-dim-2 text-center py-10">
            No messages yet. Send the first one!
          </p>
        ) : (
          (messages ?? []).map((msg) => {
            const isOwn = msg.sender_id === user.id;
            const time = new Date(msg.created_at).toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            });
            return (
              <div
                key={msg.id}
                className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] rounded-[14px] px-4 py-2.5 ${
                    isOwn
                      ? "bg-gold/15 text-cream"
                      : "bg-surf-2 border border-line-soft text-cream"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.body}</p>
                  <p
                    className={`text-[9px] mt-1 ${
                      isOwn ? "text-gold/50" : "text-dim-2"
                    }`}
                  >
                    {time}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Composer */}
      <MessageComposer threadId={threadId} />
    </main>
  );
}
