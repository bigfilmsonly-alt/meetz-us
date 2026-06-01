import { createClient } from "@/lib/supabase/server";
import { CreatorCard } from "@/components/CreatorCard";
import { Rail } from "@/components/ui/Rail";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { CREATORS } from "@/lib/data";

export default async function DiscoverPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const profile = user
    ? (await supabase.from("profiles").select("name").eq("id", user.id).single()).data
    : null;

  const firstName = profile?.name?.split(" ")[0] ?? "there";

  // Use static data for now (DB creators shown via explore)
  const spotlight = CREATORS.slice(0, 4);
  const newlyVerified = CREATORS.slice(4, 8);
  const popular = CREATORS.slice(8, 12);

  return (
    <main className="pt-6 px-5">
      {/* Greeting */}
      <div className="mb-8">
        <p className="text-xs text-dim tracking-wide uppercase mb-1">Welcome back</p>
        <h1 className="font-display text-3xl font-semibold text-cream tracking-tight">
          Hello, {firstName}
        </h1>
      </div>

      {/* Trust banner */}
      <div className="mb-8 rounded-[16px] border border-line-soft bg-surf/60 p-4 flex items-center gap-3">
        <VerifiedBadge size="lg" />
        <div>
          <p className="text-sm font-medium text-cream">Private & verified</p>
          <p className="text-xs text-dim">
            Every creator is identity-verified. Calls are private and encrypted.
          </p>
        </div>
      </div>

      {/* Spotlight */}
      <Rail title="In the Spotlight" subtitle="Featured this week" href="/app/explore" className="mb-10">
        {spotlight.map((c) => (
          <CreatorCard key={c.id} creator={c} />
        ))}
      </Rail>

      {/* Newly verified */}
      <Rail title="Newly Verified" subtitle="Just joined meetz." href="/app/explore" className="mb-10">
        {newlyVerified.map((c) => (
          <CreatorCard key={c.id} creator={c} />
        ))}
      </Rail>

      {/* Popular */}
      <Rail title="Most Popular" subtitle="Highest rated creators" href="/app/explore" className="mb-10">
        {popular.map((c) => (
          <CreatorCard key={c.id} creator={c} />
        ))}
      </Rail>
    </main>
  );
}
