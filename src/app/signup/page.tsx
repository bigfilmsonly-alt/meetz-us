import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { SignUpForm } from "./SignUpForm";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your meetz. account and start booking calls with verified creators.",
  alternates: { canonical: `${SITE_URL}/signup` },
};

export default function SignUpPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <a
            href="/"
            className="font-display text-3xl font-bold tracking-tight text-gradient-gold"
          >
            meetz.
          </a>
          <p className="mt-2 text-sm text-dim">
            Create your account
          </p>
        </div>

        <SignUpForm />

        <p className="mt-8 text-center text-xs text-dim-2">
          Already have an account?{" "}
          <a href="/signin" className="text-gold hover:underline font-medium">
            Sign in
          </a>
        </p>

        <p className="mt-4 text-center text-[10px] text-dim-2 leading-relaxed">
          By signing up you agree to our{" "}
          <a href="/terms" className="text-dim hover:text-gold">Terms</a> and{" "}
          <a href="/privacy" className="text-dim hover:text-gold">Privacy Policy</a>.
          You must be 18 or older.
        </p>
      </div>
    </div>
  );
}
