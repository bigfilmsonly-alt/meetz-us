import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, COMPANY_NAME } from "./constants";
import type { Creator } from "./data";
import { formatPrice, getMinPrice } from "./data";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: SITE_DESCRIPTION,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/explore?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function creatorJsonLd(creator: Creator) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: creator.name,
    url: `${SITE_URL}/c/${creator.handle}`,
    description: creator.headline,
    jobTitle: creator.headline,
    address: {
      "@type": "PostalAddress",
      addressLocality: creator.city,
    },
    knowsLanguage: creator.languages,
  };
}

export function creatorAggregateRatingJsonLd(creator: Creator) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${creator.name} — Private Call`,
    description: creator.headline,
    url: `${SITE_URL}/c/${creator.handle}`,
    offers: {
      "@type": "AggregateOffer",
      lowPrice: formatPrice(getMinPrice(creator)).replace("$", ""),
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: creator.rating.toString(),
      reviewCount: creator.reviewCount.toString(),
      bestRating: "5",
    },
    review: creator.reviews.slice(0, 3).map((r) => ({
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.stars.toString(),
      },
      author: {
        "@type": "Person",
        name: r.fanName,
      },
      reviewBody: r.note,
      datePublished: r.date,
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
