"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function MessageComposer({ threadId }: { threadId: string }) {
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const router = useRouter();

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = body.trim();
    if (!trimmed || sending) return;

    setSending(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ threadId, body: trimmed }),
      });

      if (res.ok) {
        setBody("");
        router.refresh();
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={handleSend}
      className="fixed bottom-20 left-0 right-0 border-t border-line-soft bg-noir/95 backdrop-blur-xl px-5 py-3"
    >
      <div className="flex items-end gap-2 max-w-lg mx-auto">
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Type a message..."
          rows={1}
          className="flex-1 rounded-[12px] border border-line-soft bg-surf/80 px-4 py-2.5 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none resize-none"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend(e);
            }
          }}
        />
        <button
          type="submit"
          disabled={!body.trim() || sending}
          className="flex h-10 w-10 items-center justify-center rounded-full disabled:opacity-30 transition-all"
          style={{ background: "var(--grad-gold)" }}
          aria-label="Send message"
        >
          <svg className="w-4 h-4 text-noir" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
          </svg>
        </button>
      </div>
    </form>
  );
}
