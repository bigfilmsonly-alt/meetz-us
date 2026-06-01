import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { ProfileEditor } from "./ProfileEditor";
import { RatesEditor } from "./RatesEditor";

export default async function StudioProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: creator } = await supabase.from("creators").select("*").eq("user_id", user.id).single();
  if (!creator) redirect("/onboarding/creator");

  const { data: offerings } = await supabase.from("offerings").select("*").eq("creator_id", creator.id).eq("active", true);

  // Payout data
  const { data: payouts } = await supabase
    .from("payouts")
    .select("*")
    .eq("creator_id", creator.id)
    .order("created_at", { ascending: false })
    .limit(10);

  // Total completed earnings (not yet paid out)
  const { data: totalEarnings } = await supabase.rpc("get_creator_earnings", {
    p_creator_id: creator.id,
    p_start: "2020-01-01T00:00:00Z",
    p_end: new Date().toISOString(),
  });

  const totalPaidOut = (payouts ?? [])
    .filter((p) => p.status === "completed")
    .reduce((sum: number, p: { amount_cents: number }) => sum + p.amount_cents, 0);

  const withdrawable = ((totalEarnings as number) ?? 0) - totalPaidOut;

  const creatorName = creator.handle
    .split("-")
    .map((w: string) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">Profile</h1>

      {/* Preview card */}
      <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5 mb-6 text-center">
        <Avatar initials={creator.initials ?? "?"} gradient={creator.gradient ?? ""} size="lg" className="mx-auto mb-3" />
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <span className="font-display text-xl font-semibold text-cream">{creatorName}</span>
          {creator.identity_verified_at && <VerifiedBadge size="md" />}
        </div>
        <p className="text-xs text-dim mb-3">{creator.headline}</p>
        <a href={`/c/${creator.handle}`} className="text-xs text-gold hover:underline">
          View public profile →
        </a>
      </div>

      {/* Verification status */}
      <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <VerifiedBadge size="md" />
            <span className="text-sm text-cream">Identity Verified</span>
          </div>
          <span className="text-[10px] text-dim">
            {creator.identity_verified_at
              ? new Date(creator.identity_verified_at).toLocaleDateString()
              : "Not verified"}
          </span>
        </div>
      </div>

      {/* Edit profile */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Edit Profile</h2>
        <ProfileEditor
          creatorId={creator.id}
          initial={{
            headline: creator.headline ?? "",
            bio: creator.bio ?? "",
            quote: creator.quote ?? "",
            city: creator.city ?? "",
            languages: (creator.languages ?? []).join(", "),
          }}
        />
      </section>

      {/* Rates */}
      <section id="rates" className="mb-8">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Rates</h2>
        <RatesEditor
          creatorId={creator.id}
          initialOfferings={(offerings ?? []).map((o) => ({
            id: o.id,
            format: o.format as "voice" | "video",
            durationMin: o.duration_min,
            priceCents: o.price_cents,
          }))}
        />
      </section>

      {/* Payouts */}
      <section id="payouts" className="mb-8">
        <h2 className="text-xs font-semibold text-dim tracking-widest uppercase mb-3">Payouts</h2>
        <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5 mb-4">
          <p className="text-xs text-dim mb-1">Withdrawable Balance</p>
          <p className="font-display text-3xl font-semibold text-cream">
            ${(Math.max(0, withdrawable) / 100).toFixed(2)}
          </p>
          <button
            className="mt-3 w-full rounded-[12px] py-2.5 text-xs font-semibold text-noir hover:brightness-110 disabled:opacity-30"
            style={{ background: "var(--grad-gold)" }}
            disabled={withdrawable <= 0}
          >
            Withdraw
          </button>
          <p className="mt-2 text-[10px] text-dim-2 text-center">
            Payouts via Stripe Connect. Funds arrive in 2-3 business days.
          </p>
        </div>

        {/* Payout history */}
        {(payouts ?? []).length > 0 && (
          <div className="space-y-2">
            {(payouts ?? []).map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-[14px] border border-line-soft bg-surf/60 px-4 py-3">
                <div>
                  <p className="text-sm text-cream">${(p.amount_cents / 100).toFixed(2)}</p>
                  <p className="text-[10px] text-dim-2">{new Date(p.created_at).toLocaleDateString()}</p>
                </div>
                <span className={`text-[10px] font-medium rounded-full px-2 py-0.5 border ${
                  p.status === "completed" ? "text-green-400 bg-green-400/10 border-green-400/20" : "text-gold bg-gold/10 border-gold/20"
                }`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
