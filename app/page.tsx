import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sun,
  Droplets,
  Wind,
  Sparkles,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";
import {
  CATEGORIES,
  SAMPLE_BRANDS,
  getPopularProducts,
} from "@/lib/products";

const CARE_TIPS = [
  {
    icon: Sun,
    accent: "bg-sunshine/30 text-forest",
    eyebrow: "Daily Shield",
    title: "Protect Your Skin",
    description:
      "Apply broad-spectrum SPF 50 fifteen minutes before heading outdoors, and reapply every two hours—especially after swimming or coastal breezes.",
  },
  {
    icon: Droplets,
    accent: "bg-forest/10 text-forest",
    eyebrow: "Stay Refreshed",
    title: "Stay Hydrated",
    description:
      "Keep chilled water and citrus-infused electrolytes within reach all afternoon. Well-hydrated skin stays luminous and comfortable in high heat.",
  },
  {
    icon: Wind,
    accent: "bg-coral-soft/75 text-forest",
    eyebrow: "Dress Smart",
    title: "Beat the Heat",
    description:
      "Choose breathable organic linen, light neutral hues, polarized UV400 eyewear, and a wide-brim straw hat to stay effortlessly cool under midday sun.",
  },
];

export default function HomePage() {
  const popularProducts = getPopularProducts();

  return (
    <div className="bg-cream">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Shop by Category */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest/70">
                Curated Edit
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-forest">
                Shop by Category
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-light transition-colors"
            >
              <span>View all collections</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.name} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Popular / Trending Products */}
      <section className="py-14 sm:py-20 border-t border-forest/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest/70">
                Season Favorites
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-forest">
                Popular &amp; Trending
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-cream-soft px-5 py-2.5 text-sm font-semibold text-forest hover:bg-forest hover:text-cream transition-colors"
            >
              <span>Explore All Products</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Summer Promotion Banner */}
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-forest shadow-[0_28px_60px_-28px_rgba(23,59,53,0.4)]">
            <img
              src="/images/promo-banner.jpg"
              alt="Tropical palm beach coastline for summer promotion"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#102B26]/92 via-[#173B35]/78 to-[#173B35]/30"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-6 py-14 sm:px-12 lg:px-16">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-sunshine px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-forest">
                  <Sparkles className="h-3.5 w-3.5" />
                  Seasonal Sample Offer
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight text-cream">
                  The Summer Collection Is Here!
                </h2>
                <p className="text-base sm:text-lg text-cream/85 max-w-xl leading-relaxed">
                  Refresh your wardrobe. Enjoy the sunshine. Save up to{" "}
                  <span className="font-bold text-sunshine">50%</span> on
                  selected UV eyewear, raffia totes, and striped Turkish beach
                  towels.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/products?sale=true"
                    className="group inline-flex items-center gap-2 rounded-full bg-sunshine px-7 py-3.5 text-sm font-bold text-forest shadow-md hover:bg-cream transition-colors"
                  >
                    <span>Shop Up to 50% Off</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center rounded-full border border-cream/35 px-6 py-3.5 text-sm font-semibold text-cream hover:bg-cream/15 transition-colors"
                  >
                    Browse Full Edit
                  </Link>
                </div>
              </div>

              <div className="hidden lg:flex lg:col-span-5 justify-end">
                <div className="rounded-2xl border border-cream/25 bg-cream/10 backdrop-blur-md p-6 text-cream max-w-xs space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sunshine">
                    Verified Demo Savings
                  </p>
                  <ul className="space-y-2.5 text-sm">
                    <li className="flex justify-between gap-4 border-b border-cream/15 pb-2">
                      <span>Classic UV Sunglasses</span>
                      <span className="font-bold text-sunshine">-50%</span>
                    </li>
                    <li className="flex justify-between gap-4 border-b border-cream/15 pb-2">
                      <span>Woven Beach Tote Bag</span>
                      <span className="font-bold text-sunshine">-50%</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span>Turkish Beach Towel</span>
                      <span className="font-bold text-sunshine">-50%</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Summer Care Tips */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest/70">
              Sunny Rituals
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-forest">
              Summer Care Tips
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              Simple seasonal habits to keep your skin protected, your mind
              refreshed, and your summer style effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CARE_TIPS.map((tip) => {
              const Icon = tip.icon;
              return (
                <article
                  key={tip.title}
                  className="rounded-3xl bg-cream-soft border border-forest/8 p-7 sm:p-8 flex flex-col gap-4 product-card-lift"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tip.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                      {tip.eyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-forest">
                      {tip.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {tip.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Top Brands (Clearly labeled as Sample Brands per PDF) */}
      <section className="py-14 sm:py-20 border-t border-forest/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block rounded-full bg-coral-soft/65 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-forest">
                Featured Sample Brands
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-forest">
                Top Brands
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted max-w-sm">
              Fictional sample labels curated to demonstrate the SunCart brand
              showcase and editorial catalog.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SAMPLE_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="group rounded-2xl bg-cream-soft border border-forest/10 p-6 flex flex-col gap-3 product-card-lift"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest font-display text-base font-semibold text-sunshine">
                    {brand.monogram}
                  </span>
                  <span className="rounded-full border border-forest/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                    Sample Brand
                  </span>
                </div>
                <div className="pt-1">
                  <h3 className="font-display text-xl font-semibold text-forest">
                    {brand.name}
                  </h3>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-coral mt-0.5">
                    {brand.category}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {brand.description}
                </p>
                <Link
                  href={`/products?q=${encodeURIComponent(brand.name)}`}
                  className="mt-auto pt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-forest-light"
                >
                  <span>Explore label</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
