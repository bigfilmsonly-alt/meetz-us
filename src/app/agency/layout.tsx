import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AgencyTabBar } from "./AgencyTabBar";

export default async function AgencyLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin?redirect=/agency");

  const { data: agency } = await supabase.from("agencies").select("id").eq("user_id", user.id).single();
  if (!agency) redirect("/onboarding/agency");

  return (
    <div className="min-h-dvh pb-20">
      {children}
      <AgencyTabBar />
    </div>
  );
}
