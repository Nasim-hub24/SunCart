import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "All Summer Essentials",
  description:
    "Browse SunCart's complete summer collection of UV sunglasses, organic linen apparel, botanical SPF skincare, and woven beach accessories.",
};

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest/70">
            The Collection
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-forest">
            Summer Essentials
          </h1>
          <p className="mt-3 text-base text-ink-muted leading-relaxed">
            Explore our thoughtfully edited lineup of warm-weather staples—made
            for bright mornings, salt-air afternoons, and golden-hour evenings.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-96 rounded-2xl bg-cream-deep/60 animate-pulse"
                />
              ))}
            </div>
          }
        >
          <ProductsCatalogClient products={products} />
        </Suspense>
      </div>
    </div>
  );
}
