import { CreatorCard } from "@/components/CreatorCard";
import { CREATORS } from "@/lib/data";
import { CATEGORIES } from "@/lib/constants";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function AppExplorePage(props: {
  searchParams: SearchParams;
}) {
  const searchParams = await props.searchParams;
  const activeCategory =
    typeof searchParams.category === "string" ? searchParams.category : "All";
  const query =
    typeof searchParams.q === "string" ? searchParams.q.toLowerCase() : "";
  const format =
    typeof searchParams.format === "string" ? searchParams.format : "";
  const maxPrice =
    typeof searchParams.maxPrice === "string"
      ? parseInt(searchParams.maxPrice, 10)
      : 0;
  const sort =
    typeof searchParams.sort === "string" ? searchParams.sort : "rating";

  let filtered = [...CREATORS];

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

  if (format) {
    filtered = filtered.filter((c) =>
      c.offerings.some((o) => o.format === format)
    );
  }

  if (maxPrice > 0) {
    filtered = filtered.filter((c) =>
      c.offerings.some((o) => o.priceCents <= maxPrice * 100)
    );
  }

  if (sort === "price") {
    filtered.sort(
      (a, b) =>
        Math.min(...a.offerings.map((o) => o.priceCents)) -
        Math.min(...b.offerings.map((o) => o.priceCents))
    );
  } else if (sort === "reviews") {
    filtered.sort((a, b) => b.reviewCount - a.reviewCount);
  } else {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  function buildUrl(overrides: Record<string, string>) {
    const params = new URLSearchParams();
    const base = { category: activeCategory, q: query, format, maxPrice: maxPrice ? String(maxPrice) : "", sort };
    const merged = { ...base, ...overrides };
    for (const [k, v] of Object.entries(merged)) {
      if (v && v !== "All" && v !== "0" && v !== "rating") params.set(k, v);
    }
    const qs = params.toString();
    return `/app/explore${qs ? `?${qs}` : ""}`;
  }

  return (
    <main className="pt-6 px-5">
      <h1 className="font-display text-3xl font-semibold text-cream tracking-tight mb-5">
        Explore
      </h1>

      {/* Search */}
      <form method="GET" action="/app/explore" className="relative mb-4">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dim-2"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          type="search"
          name="q"
          placeholder="Search creators..."
          defaultValue={query}
          className="w-full rounded-[14px] border border-line-soft bg-surf/80 py-3 pl-11 pr-4 text-sm text-cream placeholder:text-dim-2 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20"
          aria-label="Search creators"
        />
      </form>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        {CATEGORIES.map((cat) => (
          <a
            key={cat}
            href={buildUrl({ category: cat })}
            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide transition-all ${
              cat === activeCategory
                ? "bg-gold/15 text-gold border-gold/30"
                : "bg-surf-2/60 text-dim border-line-soft"
            }`}
          >
            {cat}
          </a>
        ))}
      </div>

      {/* Filter row */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto scrollbar-none">
        {/* Format filter */}
        <a
          href={buildUrl({ format: format === "video" ? "" : "video" })}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-medium whitespace-nowrap ${
            format === "video" ? "bg-gold/15 text-gold border-gold/30" : "bg-surf-2/60 text-dim border-line-soft"
          }`}
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9.75a2.25 2.25 0 002.25-2.25V7.5a2.25 2.25 0 00-2.25-2.25H4.5A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" /></svg>
          Video
        </a>
        <a
          href={buildUrl({ format: format === "voice" ? "" : "voice" })}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-medium whitespace-nowrap ${
            format === "voice" ? "bg-gold/15 text-gold border-gold/30" : "bg-surf-2/60 text-dim border-line-soft"
          }`}
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
          Voice
        </a>

        {/* Max price */}
        {[50, 100, 200].map((p) => (
          <a
            key={p}
            href={buildUrl({ maxPrice: maxPrice === p ? "0" : String(p) })}
            className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[11px] font-medium whitespace-nowrap ${
              maxPrice === p ? "bg-gold/15 text-gold border-gold/30" : "bg-surf-2/60 text-dim border-line-soft"
            }`}
          >
            Under ${p}
          </a>
        ))}

        {/* Sort */}
        <span className="text-[10px] text-dim-2 ml-auto whitespace-nowrap">Sort:</span>
        {(["rating", "price", "reviews"] as const).map((s) => (
          <a
            key={s}
            href={buildUrl({ sort: s })}
            className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[11px] font-medium whitespace-nowrap capitalize ${
              sort === s ? "bg-gold/15 text-gold border-gold/30" : "bg-surf-2/60 text-dim border-line-soft"
            }`}
          >
            {s}
          </a>
        ))}
      </div>

      {/* Results */}
      <p className="mb-4 text-xs text-dim-2">
        {filtered.length} creator{filtered.length !== 1 ? "s" : ""}
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filtered.map((c) => (
            <CreatorCard key={c.id} creator={c} className="min-w-0 max-w-none" />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-dim text-base">No creators found</p>
          <p className="text-dim-2 text-xs mt-1">Try adjusting your filters</p>
        </div>
      )}
    </main>
  );
}
