import React from "react";
import Link from "next/link";
import { ArrowRight, Sun } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-cream py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg text-center space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sunshine/35 text-forest">
          <Sun className="h-8 w-8" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest/70">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-forest">
          Off the sunny path
        </h1>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          We couldn&apos;t find the page or product you were looking for. Head
          back to the collection to keep exploring SunCart.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-light transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="rounded-full border border-forest/20 bg-white px-6 py-3 text-sm font-semibold text-forest hover:bg-cream-deep/60 transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
