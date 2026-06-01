import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { COMPANY_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${COMPANY_NAME} — the team behind meetz.`,
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-5">
          <h1 className="font-display text-4xl font-semibold text-cream mb-2">
            Contact Us
          </h1>
          <p className="text-sm text-dim mb-10">
            We&apos;d love to hear from you. Reach out to the right team below.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: "General Inquiries",
                email: "hello@meetz.us",
                desc: "Questions about the platform, partnerships, or press.",
              },
              {
                title: "Support",
                email: "support@meetz.us",
                desc: "Help with your account, bookings, or technical issues.",
              },
              {
                title: "Creator Applications",
                email: "creators@meetz.us",
                desc: "Questions about becoming a creator or agency partner.",
              },
              {
                title: "Legal & Privacy",
                email: "legal@meetz.us",
                desc: "Legal inquiries, privacy requests, or compliance questions.",
              },
            ].map((item) => (
              <div
                key={item.email}
                className="rounded-[18px] border border-line-soft bg-surf/60 p-6"
              >
                <h2 className="font-display text-lg font-semibold text-cream mb-1">
                  {item.title}
                </h2>
                <p className="text-xs text-dim mb-3">{item.desc}</p>
                <a
                  href={`mailto:${item.email}`}
                  className="text-sm font-medium text-gold hover:underline"
                >
                  {item.email}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[18px] border border-line-soft bg-surf/60 p-6 text-center">
            <p className="text-sm text-dim">
              {COMPANY_NAME} — Florida, United States
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
