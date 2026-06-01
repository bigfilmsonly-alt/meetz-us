import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { AgencySettingsForm } from "./AgencySettingsForm";

export default async function AgencySettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: agency } = await supabase.from("agencies").select("*").eq("user_id", user.id).single();
  if (!agency) redirect("/onboarding/agency");

  const { data: profile } = await supabase.from("profiles").select("name, email").eq("id", user.id).single();

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">Settings</h1>

      {/* Team */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Team</h2>
        <div className="rounded-[16px] border border-line-soft bg-surf/60 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surf-3 text-sm font-display font-semibold text-cream/80">
              {profile?.name?.[0]?.toUpperCase() ?? "?"}
            </div>
            <div>
              <p className="text-sm font-medium text-cream">{profile?.name}</p>
              <p className="text-xs text-dim">{profile?.email} &middot; Owner</p>
            </div>
          </div>
        </div>
      </section>

      {/* Agency settings */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Agency Details</h2>
        <AgencySettingsForm
          agencyId={agency.id}
          initialName={agency.name}
          initialSplit={agency.default_split_pct}
        />
      </section>

      {/* Payout account */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Payout Account</h2>
        <div className="rounded-[16px] border border-line-soft bg-surf/60 p-5 text-center">
          {agency.stripe_account_id ? (
            <div>
              <p className="text-sm text-cream">Stripe Connected</p>
              <p className="text-xs text-dim mt-1">Account: {agency.stripe_account_id.slice(0, 12)}...</p>
            </div>
          ) : (
            <div>
              <p className="text-sm text-dim mb-3">Connect a Stripe account to receive payouts</p>
              <button
                className="rounded-[12px] px-6 py-2.5 text-xs font-semibold text-noir hover:brightness-110"
                style={{ background: "var(--grad-gold)" }}
              >
                Connect Stripe
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Switch experience */}
      <section>
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Switch Experience</h2>
        <div className="grid grid-cols-2 gap-3">
          <a href="/app" className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center hover:border-line transition-colors">
            <p className="text-sm text-cream">Fan</p>
            <p className="text-[10px] text-dim mt-0.5">Browse & book</p>
          </a>
          <a href="/studio" className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center hover:border-line transition-colors">
            <p className="text-sm text-cream">Creator</p>
            <p className="text-[10px] text-dim mt-0.5">If you&apos;re also a creator</p>
          </a>
        </div>
      </section>
    </main>
  );
}
