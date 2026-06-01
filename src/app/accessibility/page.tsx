import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { COMPANY_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: `Accessibility commitment for meetz. operated by ${COMPANY_NAME}.`,
  alternates: { canonical: `${SITE_URL}/accessibility` },
};

export default function AccessibilityPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <article className="mx-auto max-w-3xl px-5">
          <h1 className="font-display text-4xl font-semibold text-cream mb-2">
            Accessibility Statement
          </h1>
          <p className="text-sm text-dim-2 mb-10">Last updated: June 1, 2026</p>

          <div className="space-y-8 text-sm text-dim leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                Our Commitment
              </h2>
              <p>
                {COMPANY_NAME} is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                Conformance Status
              </h2>
              <p>
                We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. These guidelines explain how to make web content more accessible to people with a wide array of disabilities.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                Measures Taken
              </h2>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>All interactive elements are keyboard-navigable with visible focus indicators.</li>
                <li>All images and icons include appropriate alternative text or aria labels.</li>
                <li>Color contrast ratios meet or exceed WCAG 2.2 AA requirements.</li>
                <li>Form inputs include associated labels and clear error messages.</li>
                <li>The booking flow is fully operable via keyboard and screen reader.</li>
                <li>Video calls include voice-only alternatives.</li>
                <li>We test with screen readers (VoiceOver, NVDA) and keyboard-only navigation.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                Feedback
              </h2>
              <p>
                We welcome your feedback on the accessibility of meetz. If you encounter accessibility barriers, please contact us:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-2 mt-2">
                <li>
                  Email:{" "}
                  <a href="mailto:accessibility@meetz.us" className="text-gold hover:underline">
                    accessibility@meetz.us
                  </a>
                </li>
                <li>We aim to respond to accessibility feedback within 2 business days.</li>
              </ul>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
