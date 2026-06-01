import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Referrals — Give $25, Get $25",
  description:
    "Refer a friend to meetz. and you both get $25 in credit toward your next call.",
  alternates: { canonical: `${SITE_URL}/referrals` },
};

export default function ReferralsPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <p className="inline-flex items-center rounded-full border border-line bg-surf/60 px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-gold mb-6">
            Referral Program
          </p>

          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-cream tracking-tight mb-4">
            Give <span className="text-gradient-gold">$25</span>, Get{" "}
            <span className="text-gradient-gold">$25</span>
          </h1>

          <p className="text-dim text-lg max-w-lg mx-auto mb-10">
            Share your unique referral code with friends. When they book their
            first call, you both receive $25 in credit.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {[
              {
                step: "01",
                title: "Share Your Code",
                desc: "Find your unique referral code in your profile and share it with friends.",
              },
              {
                step: "02",
                title: "They Book",
                desc: "Your friend signs up and books their first call using your code.",
              },
              {
                step: "03",
                title: "You Both Earn",
                desc: "$25 credit is added to both your account and your friend's.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-[18px] border border-line-soft bg-surf/60 p-6"
              >
                <span className="font-display text-3xl font-light text-gold/30">
                  {item.step}
                </span>
                <h2 className="mt-2 font-display text-lg font-semibold text-cream">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-dim">{item.desc}</p>
              </div>
            ))}
          </div>

          <Button href="/signup" size="lg">
            Get Started
          </Button>

          <p className="mt-6 text-xs text-dim-2">
            No limit on referrals. Credits apply to any booking.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
