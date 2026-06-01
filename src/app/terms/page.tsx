import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { COMPANY_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for meetz. operated by ${COMPANY_NAME}.`,
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <article className="mx-auto max-w-3xl px-5 prose-invert">
          <h1 className="font-display text-4xl font-semibold text-cream mb-2">
            Terms of Service
          </h1>
          <p className="text-sm text-dim-2 mb-10">
            Last updated: June 1, 2026
          </p>

          <div className="space-y-8 text-sm text-dim leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                1. Agreement to Terms
              </h2>
              <p>
                By accessing or using meetz. (&quot;the Service&quot;), operated by {COMPANY_NAME}, a Florida limited liability company, you agree to be bound by these Terms of Service. If you do not agree, do not use the Service.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                2. Eligibility
              </h2>
              <p>
                You must be at least 18 years of age to use meetz. By creating an account, you represent and warrant that you are at least 18 years old and have the legal capacity to enter into these Terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                3. The Service
              </h2>
              <p>
                meetz. is a platform that facilitates private 1-on-1 voice and video calls between fans and verified creators. We are a marketplace; we do not employ creators and are not a party to the calls themselves.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                4. Content Policy
              </h2>
              <p>
                meetz. is not an adult or explicit content platform. All users agree to maintain professional, respectful conduct during calls. Explicit, abusive, harassing, or illegal behavior will result in immediate account termination without refund.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                5. Payments & Refunds
              </h2>
              <p>
                All payments are processed securely through Stripe. Prices are displayed in USD. Fans receive a full refund if a creator no-shows or cancels a confirmed booking. Refund requests for completed calls are reviewed on a case-by-case basis.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                6. Call Recording
              </h2>
              <p>
                Calls may be recorded for safety purposes only with explicit, affirmative consent from both parties before recording begins. Recordings are stored securely, subject to strict access controls, and are reviewed only in response to a reported safety concern. See our Privacy Policy for details on retention and deletion.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                7. Creator Verification
              </h2>
              <p>
                Creators must complete identity verification through Stripe Identity before going live on the platform. The &quot;verified&quot; badge indicates that the creator&apos;s identity has been confirmed. meetz. does not guarantee the accuracy of any claims made by creators beyond identity verification.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                8. Limitation of Liability
              </h2>
              <p>
                To the maximum extent permitted by law, {COMPANY_NAME} shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                9. Governing Law
              </h2>
              <p>
                These Terms are governed by and construed in accordance with the laws of the State of Florida, without regard to conflict of law principles.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                10. Contact
              </h2>
              <p>
                Questions about these Terms? Contact us at{" "}
                <a href="mailto:legal@meetz.us" className="text-gold hover:underline">
                  legal@meetz.us
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
