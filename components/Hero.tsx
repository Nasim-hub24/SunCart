import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pt-4 pb-10 sm:pt-6 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] flex items-center shadow-[0_30px_70px_-32px_rgba(23,59,53,0.45)]">
          {/* Background tropical editorial image */}
          <img
            src="/images/hero-summer.jpg"
            alt="SunCart tropical golden hour beach landscape"
            className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
          />

          {/* Refined directional overlay keeping left text effortlessly legible */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#102B26]/90 via-[#173B35]/65 to-[#102B26]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#102B26]/55 via-transparent to-transparent"
          />

          {/* Foreground editorial copy */}
          <div className="relative z-10 w-full px-6 py-14 sm:px-12 lg:px-16">
            <div className="max-w-xl">
              {/* Honest promo pill matching real 50% off items in products.json */}
              <div className="inline-flex items-center gap-2 rounded-full bg-sunshine px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] text-forest uppercase shadow-sm animate__animated animate__fadeInUp suncart-anim">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Up to 50% Off Summer Edit</span>
              </div>

              <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] tracking-tight text-cream animate__animated animate__fadeInUp suncart-anim suncart-anim-delay-1">
                Your Summer.
                <br />
                Your Style.
                <br />
                <span className="italic text-sunshine">Your SunCart.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-cream/85 max-w-lg animate__animated animate__fadeInUp suncart-anim suncart-anim-delay-2">
                Discover everything you need to make this summer
                unforgettable—from airy organic linen outfits to UV eyewear,
                sheer SPF skincare, and woven beach essentials.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5 animate__animated animate__fadeInUp suncart-anim suncart-anim-delay-3">
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-forest shadow-md hover:bg-sunshine transition-colors duration-250"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/products?sale=true"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/35 bg-cream/10 px-6.5 py-3.5 text-sm font-semibold text-cream backdrop-blur-sm hover:bg-cream/20 hover:border-cream/60 transition-colors duration-250"
                >
                  Shop Summer Deals
                </Link>
              </div>
            </div>
          </div>

          {/* Floating mini editorial lookbook card on large screens */}
          <div className="hidden lg:block absolute right-10 bottom-10 z-10 w-64 rounded-2xl border border-cream/25 bg-cream/95 p-3 backdrop-blur-md shadow-2xl animate__animated animate__fadeInRight suncart-anim suncart-anim-delay-2">
            <div className="flex items-center gap-3">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
                <img
                  src="/images/prod-beach-tote.jpg"
                  alt="Woven Beach Tote Bag"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-sunshine/35 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-forest">
                  50% Off
                </span>
                <p className="mt-1 truncate font-display text-sm font-semibold text-forest">
                  Woven Beach Tote
                </p>
                <p className="text-xs text-ink-muted">
                  <span className="font-semibold text-forest">$22</span>{" "}
                  <span className="line-through">$44</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
