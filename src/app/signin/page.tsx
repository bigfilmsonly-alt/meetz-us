import type { Metadata } from "next";
import { Suspense } from "react";
import { SITE_URL } from "@/lib/constants";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your meetz. account.",
  alternates: { canonical: `${SITE_URL}/signin` },
};

export default function SignInPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center px-5">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="text-center mb-10">
          <a
            href="/"
            className="font-display text-3xl font-bold tracking-tight text-gradient-gold"
          >
            meetz.
          </a>
          <p className="mt-2 text-sm text-dim">
            Sign in to your account
          </p>
        </div>

        <Suspense>
          <SignInForm />
        </Suspense>

        <p className="mt-8 text-center text-xs text-dim-2">
          Don&apos;t have an account?{" "}
          <a href="/signup" className="text-gold hover:underline font-medium">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
