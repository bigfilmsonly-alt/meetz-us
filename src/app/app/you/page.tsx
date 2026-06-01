import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { SignOutButton } from "./SignOutButton";

export default async function YouPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { data: credits } = await supabase
    .from("credits")
    .select("balance_cents")
    .eq("user_id", user.id)
    .single();

  const balanceCents = credits?.balance_cents ?? 0;
  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((w: string) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-6">
        You
      </h1>

      {/* Profile card */}
      <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surf-3 text-lg font-display font-semibold text-cream/80">
            {initials}
          </div>
          <div>
            <p className="text-base font-medium text-cream">{profile?.name}</p>
            <p className="text-xs text-dim">{profile?.email}</p>
          </div>
        </div>
      </div>

      {/* Wallet */}
      <div className="rounded-[18px] border border-line-soft bg-surf/60 p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold text-dim tracking-widest uppercase">
            Wallet & Credits
          </h2>
          <span className="font-display text-2xl font-semibold text-cream">
            ${(balanceCents / 100).toFixed(2)}
          </span>
        </div>
        <div className="flex gap-2">
          <a
            href="/app/you/redeem"
            className="flex-1 rounded-[12px] border border-line-soft bg-surf-2/60 py-2.5 text-center text-xs font-medium text-dim hover:text-cream hover:border-line transition-colors"
          >
            Redeem a Gift
          </a>
          <a
            href="/app/you/add-funds"
            className="flex-1 rounded-[12px] border border-line-soft bg-surf-2/60 py-2.5 text-center text-xs font-medium text-dim hover:text-cream hover:border-line transition-colors"
          >
            Add Funds
          </a>
        </div>
      </div>

      {/* Menu items */}
      <div className="rounded-[18px] border border-line-soft bg-surf/60 divide-y divide-line-soft">
        {[
          { label: "Saved Creators", href: "/app/you/saved", icon: "heart" },
          { label: "Referrals — Give $25, Get $25", href: "/app/you/referrals", icon: "gift" },
          { label: "Payment Methods", href: "/app/you/payment", icon: "card" },
          { label: "Help & FAQ", href: "/contact", icon: "help" },
          { label: "Privacy & Data", href: "/privacy", icon: "lock" },
          { label: "Settings", href: "/app/you/settings", icon: "gear" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex items-center justify-between px-5 py-4 hover:bg-surf-2/30 transition-colors first:rounded-t-[18px] last:rounded-b-[18px]"
          >
            <div className="flex items-center gap-3">
              <MenuIcon type={item.icon} />
              <span className="text-sm text-cream">{item.label}</span>
            </div>
            <svg className="w-4 h-4 text-dim-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </a>
        ))}
      </div>

      {/* Become a creator */}
      <a
        href="/onboarding/creator"
        className="mt-6 block rounded-[18px] border border-gold/20 bg-gold/5 p-5 text-center hover:border-gold/40 transition-colors"
      >
        <p className="text-sm font-medium text-gold">Become a Creator</p>
        <p className="text-xs text-dim mt-0.5">
          Share your expertise and earn on meetz.
        </p>
      </a>

      {/* Sign out */}
      <div className="mt-6 mb-8">
        <SignOutButton />
      </div>
    </main>
  );
}

function MenuIcon({ type }: { type: string }) {
  const cls = "w-5 h-5 text-dim";
  switch (type) {
    case "heart":
      return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>;
    case "gift":
      return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H4.5a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" /></svg>;
    case "card":
      return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" /></svg>;
    case "help":
      return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" /></svg>;
    case "lock":
      return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>;
    case "gear":
      return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
    default:
      return null;
  }
}
