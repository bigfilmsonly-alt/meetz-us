import { GhostButton } from "@/components/ui/GhostButton";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-noir/70 border-b border-line-soft">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5"
        aria-label="Main navigation"
      >
        <a
          href="/"
          className="font-display text-2xl font-bold tracking-tight text-gradient-gold"
          aria-label="meetz. home"
        >
          meetz.
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="/explore"
            className="text-sm font-body text-dim hover:text-cream transition-colors"
          >
            Explore
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-body text-dim hover:text-cream transition-colors"
          >
            How It Works
          </a>
          <a
            href="#why-meetz"
            className="text-sm font-body text-dim hover:text-cream transition-colors"
          >
            Why meetz.
          </a>
        </div>

        <div className="flex items-center gap-3">
          <GhostButton href="/signin" size="sm">
            Sign In
          </GhostButton>
          <a
            href="/signup"
            className="hidden sm:inline-flex items-center rounded-[13px] px-5 py-2 text-xs font-body font-semibold tracking-wide text-noir transition-all duration-200 hover:brightness-110"
            style={{ background: "var(--grad-gold)" }}
          >
            Get Started
          </a>
        </div>
      </nav>
    </header>
  );
}
