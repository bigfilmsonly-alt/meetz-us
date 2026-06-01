import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { COMPANY_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for meetz. operated by ${COMPANY_NAME}.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <article className="mx-auto max-w-3xl px-5">
          <h1 className="font-display text-4xl font-semibold text-cream mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-dim-2 mb-10">Last updated: June 1, 2026</p>

          <div className="space-y-8 text-sm text-dim leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                1. Information We Collect
              </h2>
              <p>
                We collect information you provide directly: name, email, phone number, payment information (processed by Stripe), and profile data. For creators, we also collect identity verification data via Stripe Identity. We automatically collect usage data, device information, and IP addresses.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                2. How We Use Your Information
              </h2>
              <p>
                We use your information to: operate and improve the Service, process payments and payouts, verify identities, facilitate calls, send transactional communications (booking confirmations, reminders), ensure safety and enforce our Terms, and comply with legal obligations.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                3. Call Recordings
              </h2>
              <p>
                Calls are recorded only with explicit consent from both parties. Recordings are stored encrypted with strict access controls, retained for a maximum of 90 days, and accessible only to authorized safety team members in response to a reported concern. You may request deletion of recordings involving you.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                4. Data Sharing
              </h2>
              <p>
                We share data only with: Stripe (payments, identity verification), our WebRTC provider (call facilitation), Twilio (SMS), and as required by law. We do not sell your personal information.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                5. Your Rights (CCPA/CPRA)
              </h2>
              <p>
                California residents have the right to know what personal information we collect, request deletion, opt out of sale (we don&apos;t sell data), and non-discrimination for exercising rights. Submit requests to{" "}
                <a href="mailto:privacy@meetz.us" className="text-gold hover:underline">
                  privacy@meetz.us
                </a>.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                6. Data Retention
              </h2>
              <p>
                Account data is retained while your account is active. Call recordings are retained for a maximum of 90 days. Payment records are retained as required by financial regulations. You may request account deletion at any time.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                7. Security
              </h2>
              <p>
                We implement industry-standard security measures including encryption in transit and at rest, access controls, and regular security reviews. Calls are end-to-end encrypted via WebRTC.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                8. Contact
              </h2>
              <p>
                For privacy-related inquiries, contact{" "}
                <a href="mailto:privacy@meetz.us" className="text-gold hover:underline">
                  privacy@meetz.us
                </a>.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
