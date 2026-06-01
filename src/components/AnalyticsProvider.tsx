"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function AnalyticsProvider() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = `${pathname}${searchParams.toString() ? `?${searchParams}` : ""}`;

    // PostHog
    if (typeof window !== "undefined" && "posthog" in window) {
      const ph = (window as Record<string, unknown>).posthog as {
        capture: (event: string, props?: Record<string, string>) => void;
      };
      ph?.capture("$pageview", { $current_url: url });
    }

    // GA4
    if (typeof window !== "undefined" && "gtag" in window) {
      const gtag = (window as Record<string, unknown>).gtag as (
        cmd: string,
        action: string,
        params: Record<string, string>
      ) => void;
      gtag?.("event", "page_view", { page_path: url });
    }
  }, [pathname, searchParams]);

  return null;
}
