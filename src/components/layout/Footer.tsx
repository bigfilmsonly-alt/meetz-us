import { COMPANY_NAME } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line-soft bg-noir-2/60">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a
              href="/"
              className="font-display text-2xl font-bold tracking-tight text-gradient-gold"
            >
              meetz.
            </a>
            <p className="mt-3 text-sm text-dim leading-relaxed max-w-xs">
              Private 1-on-1 voice and video calls with verified creators.
              An audience with the extraordinary.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-body text-xs font-semibold tracking-widest uppercase text-dim-2 mb-4">
              Product
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="/explore" className="text-sm text-dim hover:text-cream transition-colors">
                  Explore Creators
                </a>
              </li>
              <li>
                <a href="/referrals" className="text-sm text-dim hover:text-cream transition-colors">
                  Referrals
                </a>
              </li>
              <li>
                <a href="/contact" className="text-sm text-dim hover:text-cream transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Creators */}
          <div>
            <h3 className="font-body text-xs font-semibold tracking-widest uppercase text-dim-2 mb-4">
              Creators
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="/onboarding/creator" className="text-sm text-dim hover:text-cream transition-colors">
                  Become a Creator
                </a>
              </li>
              <li>
                <a href="/onboarding/agency" className="text-sm text-dim hover:text-cream transition-colors">
                  Agency Partners
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-body text-xs font-semibold tracking-widest uppercase text-dim-2 mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="/terms" className="text-sm text-dim hover:text-cream transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/privacy" className="text-sm text-dim hover:text-cream transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/accessibility" className="text-sm text-dim hover:text-cream transition-colors">
                  Accessibility
                </a>
              </li>
              <li>
                <a href="/sms-terms" className="text-sm text-dim hover:text-cream transition-colors">
                  SMS Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="rule-gold mt-12 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-dim-2">
            &copy; {year} {COMPANY_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-dim-2">
            Verified identities. Private sessions. No explicit content.
          </p>
        </div>
      </div>
    </footer>
  );
}
