"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={handleSignOut}
      className="w-full rounded-[13px] border border-line-soft py-3 text-sm font-medium text-dim hover:text-cream hover:border-line transition-colors"
    >
      Sign Out
    </button>
  );
}
