import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { COMPANY_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "SMS Terms",
  description: `SMS Terms and Conditions for meetz. operated by ${COMPANY_NAME}.`,
  alternates: { canonical: `${SITE_URL}/sms-terms` },
};

export default function SmsTermsPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <article className="mx-auto max-w-3xl px-5">
          <h1 className="font-display text-4xl font-semibold text-cream mb-2">
            SMS Terms & Conditions
          </h1>
          <p className="text-sm text-dim-2 mb-10">Last updated: June 1, 2026</p>

          <div className="space-y-8 text-sm text-dim leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                SMS Program
              </h2>
              <p>
                By providing your phone number and opting in, you consent to receive transactional SMS messages from meetz. ({COMPANY_NAME}) including booking confirmations, reminders, and account notifications.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                Message Frequency
              </h2>
              <p>
                Message frequency varies based on your activity. You will receive messages related to your bookings and account only. We do not send marketing or promotional SMS.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                Opt-Out
              </h2>
              <p>
                Reply STOP to any message to opt out. You will receive a confirmation message and no further SMS messages. You may also opt out through your account settings.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                Help
              </h2>
              <p>
                Reply HELP to any message for assistance, or contact{" "}
                <a href="mailto:support@meetz.us" className="text-gold hover:underline">
                  support@meetz.us
                </a>.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                Costs
              </h2>
              <p>
                Message and data rates may apply. meetz. does not charge for SMS messages, but your carrier&apos;s standard messaging rates apply.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-cream mb-3">
                Privacy
              </h2>
              <p>
                Your phone number and SMS data are handled in accordance with our{" "}
                <a href="/privacy" className="text-gold hover:underline">
                  Privacy Policy
                </a>
                . We do not sell or share phone numbers for marketing purposes.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
