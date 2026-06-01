"use client";

type EventName =
  | "view_home"
  | "view_creator"
  | "initiate_checkout"
  | "add_payment_info"
  | "purchase"
  | "join_call"
  | "complete_call"
  | "submit_review"
  | "redeem_gift"
  | "refer_sent";

type EventProps = Record<string, string | number | boolean>;

export function track(event: EventName, props?: EventProps) {
  // PostHog
  if (typeof window !== "undefined" && "posthog" in window) {
    (window as Record<string, unknown>).posthog &&
      (
        (window as Record<string, unknown>).posthog as {
          capture: (event: string, props?: EventProps) => void;
        }
      ).capture(event, props);
  }

  // GA4 gtag
  if (typeof window !== "undefined" && "gtag" in window) {
    (window as Record<string, unknown>).gtag &&
      (
        (window as Record<string, unknown>).gtag as (
          cmd: string,
          event: string,
          params?: EventProps
        ) => void
      )("event", event, props);
  }

  // Debug in dev
  if (process.env.NODE_ENV === "development") {
    console.log(`[analytics] ${event}`, props);
  }
}
