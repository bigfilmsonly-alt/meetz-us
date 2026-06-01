"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

export default function GlobalError({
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
    <html lang="en">
      <body style={{ background: "#0B0908", color: "#F4ECDE", fontFamily: "system-ui", margin: 0 }}>
        <main style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "20px", textAlign: "center" }}>
          <h1 style={{ fontSize: "24px", marginBottom: "8px" }}>Something went wrong</h1>
          <p style={{ fontSize: "14px", color: "#A2937A", marginBottom: "24px" }}>
            We&apos;re experiencing a critical error. Please try again.
          </p>
          <button
            onClick={reset}
            style={{ background: "linear-gradient(135deg, #E8CE94, #C9A24B 55%, #9C7726)", color: "#0B0908", border: "none", borderRadius: "13px", padding: "12px 24px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
