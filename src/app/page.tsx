import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { GhostButton } from "@/components/ui/GhostButton";
import { CreatorCard } from "@/components/CreatorCard";
import { Rail } from "@/components/ui/Rail";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { CREATORS } from "@/lib/data";
import { organizationJsonLd, webSiteJsonLd } from "@/lib/json-ld";

const TRUST_CHIPS = [
  { icon: "shield", label: "Verified Identities" },
  { icon: "lock", label: "Private & Encrypted" },
  { icon: "ban", label: "No Explicit Content" },
  { icon: "refund", label: "Refund Protection" },
];

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "Browse our curated directory of verified creators across music, film, sports, business, and more.",
    icon: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z",
  },
  {
    number: "02",
    title: "Book",
    description: "Choose a voice or video call, pick a time that works for both of you, and pay securely.",
    icon: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5",
  },
  {
    number: "03",
    title: "Connect",
    description: "Join your private call — a real, personal conversation. Rate your experience and tip if you'd like.",
    icon: "M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z",
  },
];

const FAQ_ITEMS = [
  { q: "What is meetz.?", a: "meetz. is a premium platform for booking private 1-on-1 voice and video calls with verified creators. Think of it as an audience with the extraordinary — a real, personal conversation with someone you admire." },
  { q: "How are creators verified?", a: "Every creator goes through identity verification powered by Stripe Identity before they can go live. The gold verified badge means their identity has been confirmed and they meet our community standards." },
  { q: "Is this an adult or cam platform?", a: "No. meetz. has a strict no-explicit-content policy. All sessions are private, professional conversations. Verified identities and recording for safety help maintain a respectful environment." },
  { q: "What if a creator doesn't show up?", a: "You're protected. If a creator no-shows or cancels without rescheduling, you receive a full refund automatically. No questions asked." },
  { q: "Are calls recorded?", a: "Calls can be recorded for safety purposes only, with explicit consent from both parties before recording begins. Recordings are never shared and are subject to strict retention and access policies." },
  { q: "How do referrals work?", a: "Share your unique referral code. When someone books their first call using your code, you both receive $25 in credit. There's no limit to how many friends you can refer." },
];

export default function Home() {
  const spotlightCreators = CREATORS.slice(0, 4);
  const newCreators = CREATORS.slice(4, 8);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd()) }} />

      <Header />

      <main>
        {/* Hero */}
        <section className="relative min-h-dvh flex items-center justify-center overflow-hidden pt-20">
          {/* Layered background */}
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(ellipse 70% 50% at 50% 35%, rgba(201,162,75,0.14) 0%, transparent 70%)" }} />
            <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 20% 80%, rgba(201,162,75,0.08) 0%, transparent 40%)" }} />
            <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 80% 20%, rgba(160,124,46,0.06) 0%, transparent 35%)" }} />
          </div>

          <div className="relative mx-auto max-w-5xl px-6 text-center">
            {/* Eyebrow */}
            <div className="fade-in mb-8 inline-flex items-center gap-2.5 trust-chip">
              <VerifiedBadge size="sm" />
              <span className="text-[11px] font-medium tracking-[0.15em] uppercase text-gold/90">
                Private calls with verified creators
              </span>
            </div>

            <h1 className="fade-in fade-in-delay-1 font-display text-5xl sm:text-6xl md:text-[5.5rem] font-semibold leading-[1.02] tracking-tight text-cream">
              An audience with
              <br />
              <span className="text-gradient-gold">the extraordinary</span>
            </h1>

            <p className="fade-in fade-in-delay-2 mx-auto mt-7 max-w-xl text-lg text-dim leading-relaxed font-light">
              Book private 1-on-1 voice and video calls with the world&apos;s most
              interesting people. Verified identities. Real conversations.
            </p>

            <div className="fade-in fade-in-delay-3 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/explore" size="lg">
                Explore Creators
              </Button>
              <GhostButton href="/onboarding/creator" size="lg">
                Become a Creator
              </GhostButton>
            </div>

            {/* Trust chips */}
            <div className="fade-in fade-in-delay-4 mt-16 flex flex-wrap items-center justify-center gap-3">
              {TRUST_CHIPS.map((chip) => (
                <div key={chip.label} className="trust-chip">
                  <TrustIcon type={chip.icon} />
                  <span className="text-[11px] text-dim font-medium tracking-wide">
                    {chip.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-noir to-transparent" aria-hidden="true" />
        </section>

        {/* Spotlight creators */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <Rail title="In the Spotlight" subtitle="Featured creators this week" href="/explore">
            {spotlightCreators.map((c) => (
              <CreatorCard key={c.id} creator={c} />
            ))}
          </Rail>
        </section>

        <div className="rule-gold mx-auto max-w-xl" />

        {/* How it works */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center mb-16">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-gold/70 mb-3">The Experience</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-cream tracking-tight">
              How it works
            </h2>
            <p className="mt-4 text-dim text-base font-light max-w-md mx-auto">
              Three steps to a conversation you&apos;ll remember.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.number} className="card-luxe p-8 text-center group">
                <div className="relative mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/8 border border-gold/15 transition-all duration-500 group-hover:bg-gold/15 group-hover:shadow-[0_0_25px_rgba(201,162,75,0.12)]">
                  <svg className="w-6 h-6 text-gold transition-transform duration-500 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={step.icon} />
                  </svg>
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-noir border border-gold/20 text-[10px] font-display font-semibold text-gold">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-cream mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-dim leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Newly verified */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <Rail title="Newly Verified" subtitle="Recently joined the community" href="/explore">
            {newCreators.map((c) => (
              <CreatorCard key={c.id} creator={c} />
            ))}
          </Rail>
        </section>

        <div className="rule-gold mx-auto max-w-xl" />

        {/* Why meetz. */}
        <section id="why-meetz" className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center mb-16">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-gold/70 mb-3">Our Promise</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-cream tracking-tight">
              Why meetz.
            </h2>
            <p className="mt-4 text-dim text-base font-light max-w-lg mx-auto">
              A members&apos;-club experience built on trust, privacy, and real human connection.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "Verified Identities", desc: "Every creator passes Stripe Identity verification. The gold badge means a real, confirmed person is on the other end.", icon: "shield" },
              { title: "Private & Encrypted", desc: "Calls are end-to-end encrypted. No one listens in. No public broadcasts. Just you and the creator.", icon: "lock" },
              { title: "Refund Protection", desc: "If a creator no-shows or cancels, you get a full refund or reschedule. Your money is always protected.", icon: "refund" },
              { title: "No Explicit Content", desc: "meetz. is not an adult platform. Our community standards and verified identities keep every session professional and respectful.", icon: "ban" },
              { title: "Recording for Safety", desc: "With consent from both parties, calls can be recorded for safety. Recordings are never shared and have strict access controls.", icon: "eye" },
              { title: "Gift a Call", desc: "Know someone who'd love a private session with their favorite creator? Send it as a gift — it's that easy.", icon: "gift" },
            ].map((item) => (
              <div key={item.title} className="card-luxe p-7 group">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gold/8 border border-gold/12 transition-all duration-500 group-hover:bg-gold/15 group-hover:shadow-[0_0_20px_rgba(201,162,75,0.1)]">
                  <TrustIcon type={item.icon} />
                </div>
                <h3 className="font-display text-xl font-semibold text-cream mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-dim leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="rule-gold mx-auto max-w-xl" />

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-6 py-24">
          <div className="text-center mb-14">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-gold/70 mb-3">Questions</p>
            <h2 className="font-display text-4xl font-semibold text-cream tracking-tight">
              Frequently Asked
            </h2>
          </div>

          <div className="space-y-0">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group border-b border-line-soft/60">
                <summary className="flex cursor-pointer items-center justify-between py-6 text-base font-body font-medium text-cream hover:text-gold transition-colors duration-300 list-none">
                  {item.q}
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-line-soft group-hover:border-gold/30 transition-all duration-300">
                    <svg
                      className="w-3.5 h-3.5 text-dim group-open:rotate-45 transition-transform duration-300"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </summary>
                <p className="pb-6 text-sm text-dim leading-relaxed pr-10 font-light">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="rule-gold mx-auto max-w-xl" />

        {/* CTA */}
        <section className="relative mx-auto max-w-5xl px-6 py-32 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-25" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,162,75,0.12) 0%, transparent 70%)" }} aria-hidden="true" />
          <div className="relative">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-cream tracking-tight leading-[1.05]">
              Ready for a conversation
              <br />
              <span className="text-gradient-gold">you won&apos;t forget?</span>
            </h2>
            <p className="mt-6 text-dim text-lg max-w-lg mx-auto font-light">
              Join thousands who&apos;ve experienced the intimacy of a private call
              with someone extraordinary.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/explore" size="lg">
                Explore Creators
              </Button>
              <GhostButton href="/onboarding/creator" size="lg">
                Apply as a Creator
              </GhostButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function TrustIcon({ type }: { type: string }) {
  const cls = "w-4 h-4 text-gold";
  switch (type) {
    case "shield":
      return (<svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>);
    case "lock":
      return (<svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>);
    case "ban":
      return (<svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>);
    case "refund":
      return (<svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" /></svg>);
    case "eye":
      return (<svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>);
    case "gift":
      return (<svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H4.5a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.25 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" /></svg>);
    default:
      return null;
  }
}
