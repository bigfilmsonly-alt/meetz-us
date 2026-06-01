"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-5 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
        <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
      </div>
      <h1 className="font-display text-2xl font-semibold text-cream mb-2">
        Something went wrong
      </h1>
      <p className="text-sm text-dim max-w-sm mb-8">
        We&apos;re sorry for the inconvenience. Please try again.
      </p>
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="rounded-[13px] px-6 py-3 text-sm font-semibold text-noir hover:brightness-110"
          style={{ background: "var(--grad-gold)" }}
        >
          Try Again
        </button>
        <a
          href="/"
          className="rounded-[13px] border border-line-soft px-6 py-3 text-sm font-medium text-dim hover:text-cream"
        >
          Go Home
        </a>
      </div>
    </main>
  );
}
