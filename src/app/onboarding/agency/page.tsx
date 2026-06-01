import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/constants";
import { AgencyOnboardingForm } from "./AgencyOnboardingForm";

export const metadata: Metadata = {
  title: "Agency Partners",
  description: "Manage a roster of creators on meetz. and earn from every booking.",
  alternates: { canonical: `${SITE_URL}/onboarding/agency` },
};

export default async function AgencyOnboardingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    const { data: existing } = await supabase.from("agencies").select("id").eq("user_id", user.id).single();
    if (existing) redirect("/agency");
  }

  return (
    <div className="min-h-dvh">
      <div className="border-b border-line-soft px-5 py-4">
        <a href="/" className="font-display text-2xl font-bold tracking-tight text-gradient-gold">meetz.</a>
      </div>

      <div className="mx-auto max-w-lg px-5 py-10">
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl font-semibold text-cream mb-2">Agency Partners</h1>
          <p className="text-sm text-dim max-w-sm mx-auto">
            Manage a roster of creators, set revenue splits, and track earnings across your entire talent pool.
          </p>
        </div>

        {!user ? (
          <div className="text-center">
            <div className="rounded-[18px] border border-line-soft bg-surf/60 p-6 mb-6 text-left space-y-3">
              {["Manage multiple creators from one dashboard", "Custom revenue splits per creator (default 80/20)", "All-roster booking and earnings analytics", "Centralized payouts via Stripe Connect"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-sm text-dim">{item}</span>
                </div>
              ))}
            </div>
            <a
              href="/signup"
              className="inline-flex items-center rounded-[13px] px-8 py-3 text-sm font-semibold text-noir hover:brightness-110"
              style={{ background: "var(--grad-gold)" }}
            >
              Create Account
            </a>
            <p className="mt-3 text-xs text-dim-2">
              Already have an account? <a href="/signin?redirect=/onboarding/agency" className="text-gold hover:underline">Sign in</a>
            </p>
          </div>
        ) : (
          <AgencyOnboardingForm />
        )}
      </div>
    </div>
  );
}
