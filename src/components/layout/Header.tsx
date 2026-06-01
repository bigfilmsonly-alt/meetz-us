export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Hairline gold accent at very top */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="backdrop-blur-2xl bg-noir/60 border-b border-line-soft/50">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
          aria-label="Main navigation"
        >
          <a
            href="/"
            className="font-display text-2xl font-bold tracking-tight text-gradient-gold"
            aria-label="meetz. home"
          >
            meetz.
          </a>

          <div className="hidden md:flex items-center gap-10">
            {[
              { href: "/explore", label: "Explore" },
              { href: "#how-it-works", label: "How It Works" },
              { href: "#why-meetz", label: "Why meetz." },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[13px] font-body font-medium text-dim tracking-wide hover:text-cream transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-gold/50 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/signin"
              className="text-[13px] font-body font-medium text-dim hover:text-cream transition-colors duration-300 tracking-wide px-4 py-2"
            >
              Sign In
            </a>
            <a
              href="/signup"
              className="btn-primary btn-sm group"
            >
              Get Started
              <svg className="w-3 h-3 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
              </svg>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
