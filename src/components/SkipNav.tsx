export function SkipNav() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[10000] focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-noir focus:outline-none"
      style={{ background: "var(--grad-gold)" }}
    >
      Skip to main content
    </a>
  );
}
