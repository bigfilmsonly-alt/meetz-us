import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { StudioTabBar } from "./StudioTabBar";

export default async function StudioLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin?redirect=/studio");

  const { data: creator } = await supabase
    .from("creators")
    .select("id, status")
    .eq("user_id", user.id)
    .single();

  if (!creator || creator.status !== "active") {
    redirect("/onboarding/creator");
  }

  return (
    <div className="min-h-dvh pb-20">
      {children}
      <StudioTabBar />
    </div>
  );
}
