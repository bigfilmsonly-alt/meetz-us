import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CreatorCard } from "@/components/CreatorCard";
import { CREATORS } from "@/lib/data";
import { CATEGORIES, SITE_URL } from "@/lib/constants";
import { breadcrumbJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Explore Creators",
  description:
    "Browse verified creators across music, film, sports, comedy, business, wellness, and more. Book a private 1-on-1 call today.",
  alternates: {
    canonical: `${SITE_URL}/explore`,
  },
  openGraph: {
    title: "Explore Creators | meetz.",
    description:
      "Browse verified creators across music, film, sports, comedy, business, wellness, and more.",
    url: `${SITE_URL}/explore`,
  },
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function ExplorePage(props: {
  searchParams: SearchParams;
}) {
  const searchParams = await props.searchParams;
  const activeCategory =
    typeof searchParams.category === "string" ? searchParams.category : "All";
  const query =
    typeof searchParams.q === "string" ? searchParams.q.toLowerCase() : "";

  let filtered = CREATORS;

  if (activeCategory !== "All") {
    filtered = filtered.filter((c) => c.category === activeCategory);
  }

  if (query) {
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.headline.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query) ||
        c.city.toLowerCase().includes(query)
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: SITE_URL },
              { name: "Explore", url: `${SITE_URL}/explore` },
            ])
          ),
        }}
      />

      <Header />

      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-5">
          {/* Header */}
          <div className="mb-10">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-cream tracking-tight">
              Explore Creators
            </h1>
            <p className="mt-3 text-dim text-base max-w-lg">
              Discover verified voices across every field. Filter by category or search
              for someone specific.
            </p>
          </div>

          {/* Search */}
          <div className="mb-6">
            <form method="GET" action="/explore" className="relative max-w-md">
              <input type="hidden" name="category" value={activeCategory} />
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dim-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
              <input
                type="search"
                name="q"
                placeholder="Search creators, categories, cities..."
                defaultValue={query}
                className="w-full rounded-[14px] border border-line-soft bg-surf/80 py-3 pl-11 pr-4 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
                aria-label="Search creators"
              />
            </form>
          </div>

          {/* Category chips */}
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <a
                  key={cat}
                  href={`/explore?category=${encodeURIComponent(cat)}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
                  role="tab"
                  aria-selected={isActive}
                  className={`inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? "bg-gold/15 text-gold border-gold/30"
                      : "bg-surf-2/60 text-dim border-line-soft hover:border-line hover:text-cream/80"
                  }`}
                >
                  {cat}
                </a>
              );
            })}
          </div>

          {/* Results count */}
          <p className="mb-6 text-sm text-dim-2">
            {filtered.length} creator{filtered.length !== 1 ? "s" : ""}
            {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
            {query ? ` matching "${query}"` : ""}
          </p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filtered.map((c) => (
                <CreatorCard
                  key={c.id}
                  creator={c}
                  className="min-w-0 max-w-none"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-dim text-lg">No creators found.</p>
              <p className="text-dim-2 text-sm mt-2">
                Try a different category or search term.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
