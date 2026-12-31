import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy practices for the SunCart demo eCommerce storefront.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:text-forest-light"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <div className="rounded-[2rem] bg-cream-soft border border-forest/10 p-8 sm:p-12 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest/70">
              Legal &amp; Demo Notice
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-forest">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              Last updated: December 2026
            </p>
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-ink">
            <p>
              SunCart is a demonstration summer lifestyle eCommerce application
              built for educational and portfolio purposes. We respect your
              privacy and collect only the minimum information required to
              demonstrate account registration, sign-in, and profile updates.
            </p>
            <h2 className="font-display text-xl font-semibold text-forest pt-2">
              1. Account Information
            </h2>
            <p>
              When you register, your name, email address, optional profile
              image URL, and securely hashed password are stored via BetterAuth.
              No real payments or financial details are collected.
            </p>
            <h2 className="font-display text-xl font-semibold text-forest pt-2">
              2. Shopping Bag Storage
            </h2>
            <p>
              Items added to your shopping bag are saved locally in your
              browser&apos;s `localStorage` so your demo selection remains
              intact across refreshes.
            </p>
            <h2 className="font-display text-xl font-semibold text-forest pt-2">
              3. Contact
            </h2>
            <p>
              Questions about this demo storefront can be directed to{" "}
              <a
                href="mailto:hello@suncart.store"
                className="font-semibold text-forest underline underline-offset-4"
              >
                hello@suncart.store
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
