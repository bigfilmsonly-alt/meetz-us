import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { GhostButton } from "@/components/ui/GhostButton";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { CreatorCard } from "@/components/CreatorCard";
import { TrackPageView } from "@/components/TrackPageView";
import {
  getCreatorByHandle,
  getCreatorsByCategory,
  formatPrice,
  getMinPrice,
  CREATORS,
} from "@/lib/data";
import { SITE_URL } from "@/lib/constants";
import {
  creatorJsonLd,
  creatorAggregateRatingJsonLd,
  breadcrumbJsonLd,
} from "@/lib/json-ld";

type PageProps = {
  params: Promise<{ handle: string }>;
};

export async function generateStaticParams() {
  return CREATORS.map((c) => ({ handle: c.handle }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { handle } = await props.params;
  const creator = getCreatorByHandle(handle);
  if (!creator) return {};

  const title = `${creator.name} — ${creator.headline}`;
  const description = `Book a private ${creator.offerings.some((o) => o.format === "video") ? "video" : "voice"} call with ${creator.name}. ${creator.headline}. From ${formatPrice(getMinPrice(creator))}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/c/${creator.handle}`,
    },
    openGraph: {
      title: `${creator.name} | meetz.`,
      description,
      url: `${SITE_URL}/c/${creator.handle}`,
      type: "profile",
    },
    twitter: {
      card: "summary_large_image",
      title: `${creator.name} | meetz.`,
      description,
    },
  };
}

export default async function CreatorProfilePage(props: PageProps) {
  const { handle } = await props.params;
  const creator = getCreatorByHandle(handle);
  if (!creator) notFound();

  const similar = getCreatorsByCategory(creator.category)
    .filter((c) => c.id !== creator.id)
    .slice(0, 4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(creatorJsonLd(creator)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(creatorAggregateRatingJsonLd(creator)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: SITE_URL },
              { name: "Explore", url: `${SITE_URL}/explore` },
              { name: creator.category, url: `${SITE_URL}/explore?category=${encodeURIComponent(creator.category)}` },
              { name: creator.name, url: `${SITE_URL}/c/${creator.handle}` },
            ])
          ),
        }}
      />

      <TrackPageView event="view_creator" props={{ handle: creator.handle, category: creator.category }} />
      <Header />

      <main className="pt-20 pb-16">
        {/* Hero section */}
        <section className="relative overflow-hidden">
          {/* Background gradient based on creator */}
          <div
            className="absolute inset-0 h-80 opacity-40"
            style={{ background: creator.gradient }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 h-80"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, var(--color-noir) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-3xl px-5 pt-16 pb-10 text-center">
            {/* Avatar */}
            <div className="flex justify-center mb-5">
              <Avatar
                initials={creator.initials}
                gradient={creator.gradient}
                size="xl"
                className="ring-4 ring-noir shadow-2xl"
              />
            </div>

            {/* Name + badge */}
            <div className="flex items-center justify-center gap-2 mb-2">
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-cream tracking-tight">
                {creator.name}
              </h1>
              {creator.verified && <VerifiedBadge size="lg" />}
            </div>

            {/* Headline */}
            <p className="text-base text-dim">{creator.headline}</p>

            {/* Trust chips row */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surf-2/80 border border-line-soft px-3 py-1 text-xs text-dim">
                <svg className="w-3 h-3 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
                </svg>
                Responds in ~{creator.responseMinutes}m
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surf-2/80 border border-line-soft px-3 py-1 text-xs text-dim">
                <svg className="w-3 h-3 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
                </svg>
                {creator.languages.join(", ")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surf-2/80 border border-line-soft px-3 py-1 text-xs text-dim">
                <svg className="w-3 h-3 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {creator.city}
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center justify-center gap-2 mt-5">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(creator.rating) ? "text-gold" : "text-dim-2/30"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-medium text-cream">{creator.rating}</span>
              <span className="text-xs text-dim-2">({creator.reviewCount} reviews)</span>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-5">
          {/* Quote */}
          {creator.quote && (
            <blockquote className="my-8 border-l-2 border-gold/40 pl-5 py-2">
              <p className="font-display text-xl italic text-cream/80 leading-relaxed">
                &ldquo;{creator.quote}&rdquo;
              </p>
            </blockquote>
          )}

          {/* Bio */}
          <section className="mb-10">
            <h2 className="font-display text-xl font-semibold text-cream mb-3">
              About
            </h2>
            <p className="text-sm text-dim leading-relaxed">{creator.bio}</p>
          </section>

          {/* Stats */}
          <section className="mb-10">
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center">
                <span className="block font-display text-2xl font-semibold text-cream">
                  {creator.stats.completedCalls.toLocaleString()}
                </span>
                <span className="text-[11px] text-dim tracking-wide uppercase">
                  Calls completed
                </span>
              </div>
              <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center">
                <span className="block font-display text-2xl font-semibold text-cream">
                  {creator.stats.repeatRate}%
                </span>
                <span className="text-[11px] text-dim tracking-wide uppercase">
                  Repeat rate
                </span>
              </div>
              <div className="rounded-[14px] border border-line-soft bg-surf/60 p-4 text-center">
                <span className="block font-display text-2xl font-semibold text-cream">
                  {creator.stats.memberSince}
                </span>
                <span className="text-[11px] text-dim tracking-wide uppercase">
                  Member since
                </span>
              </div>
            </div>
          </section>

          <div className="rule-gold mb-10" />

          {/* Offerings */}
          <section className="mb-10">
            <h2 className="font-display text-xl font-semibold text-cream mb-5">
              Book a Call
            </h2>
            <div className="space-y-3">
              {creator.offerings.map((offering) => (
                <div
                  key={offering.id}
                  className="flex items-center justify-between rounded-[14px] border border-line-soft bg-surf/60 p-4 hover:border-line transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10">
                      {offering.format === "video" ? (
                        <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                          <path strokeLinecap="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9.75a2.25 2.25 0 002.25-2.25V7.5a2.25 2.25 0 00-2.25-2.25H4.5A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-cream capitalize">
                        {offering.format} Call
                      </p>
                      <p className="text-xs text-dim">
                        {offering.durationMin} minutes
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-display font-semibold text-cream">
                      {formatPrice(offering.priceCents)}
                    </span>
                    <Button size="sm" href={`/app/book/${creator.handle}`}>Book</Button>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-dim-2 text-center">
              Refund protection included. Full refund if the creator cancels or no-shows.
            </p>
          </section>

          <div className="rule-gold mb-10" />

          {/* Reviews */}
          <section className="mb-10">
            <h2 className="font-display text-xl font-semibold text-cream mb-5">
              Reviews
            </h2>
            <div className="space-y-4">
              {creator.reviews.map((review) => (
                <div
                  key={review.id}
                  className="rounded-[14px] border border-line-soft bg-surf/60 p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surf-3 text-xs font-medium text-dim">
                        {review.fanInitials}
                      </div>
                      <span className="text-sm font-medium text-cream">
                        {review.fanName}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                          key={i}
                          className={`w-3 h-3 ${i < review.stars ? "text-gold" : "text-dim-2/30"}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-dim leading-relaxed">
                    {review.note}
                  </p>
                  <p className="mt-2 text-[10px] text-dim-2">{review.date}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <Button href={`/app/book/${creator.handle}`} size="lg" className="flex-1">
              Book a Call
            </Button>
            <GhostButton size="lg" className="flex-1">
              Send a Message
            </GhostButton>
            <GhostButton href={`/app/book/${creator.handle}`} size="lg" className="flex-1">
              Gift a Call
            </GhostButton>
          </div>

          <div className="rule-gold mb-10" />

          {/* More like this */}
          {similar.length > 0 && (
            <section className="mb-10">
              <h2 className="font-display text-xl font-semibold text-cream mb-5">
                More in {creator.category}
              </h2>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                {similar.map((c) => (
                  <CreatorCard key={c.id} creator={c} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
