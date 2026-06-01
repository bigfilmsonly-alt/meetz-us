import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/constants";
import { OnboardingWizard } from "./OnboardingWizard";

export const metadata: Metadata = {
  title: "Become a Creator",
  description: "Apply to become a verified creator on meetz. and start earning from private calls.",
  alternates: { canonical: `${SITE_URL}/onboarding/creator` },
};

export default async function CreatorOnboardingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Check if already a creator
  if (user) {
    const { data: existing } = await supabase
      .from("creators")
      .select("id, status")
      .eq("user_id", user.id)
      .single();

    if (existing?.status === "active") {
      redirect("/studio");
    }
  }

  return (
    <div className="min-h-dvh">
      {/* Header */}
      <div className="border-b border-line-soft px-5 py-4">
        <a href="/" className="font-display text-2xl font-bold tracking-tight text-gradient-gold">
          meetz.
        </a>
      </div>

      <OnboardingWizard isAuthed={!!user} />
    </div>
  );
}
