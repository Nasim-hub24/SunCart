import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Globe, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest text-cream/90 border-t border-forest-light/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1 space-y-4">
            <Link href="/" className="inline-block" aria-label="SunCart Home">
              <BrandMark variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-cream/75 max-w-xs">
              Summer Essentials, Endless Sunshine. Curated UV eyewear, airy
              organic linen, botanical sun care, and woven resort accessories.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/80 hover:border-sunshine hover:text-sunshine transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Community"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/80 hover:border-sunshine hover:text-sunshine transition-colors"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="mailto:hello@suncart.store"
                aria-label="Email SunCart"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/80 hover:border-sunshine hover:text-sunshine transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-sunshine mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "All Products" },
                { href: "/products?sale=true", label: "Summer Deals" },
                { href: "/profile", label: "My Profile" },
                { href: "/privacy", label: "Privacy Policy" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-cream/75 hover:text-sunshine transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-sunshine mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                "Sunglasses",
                "Summer Fashion",
                "Skincare",
                "Beach Accessories",
              ].map((category) => (
                <li key={category}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category)}`}
                    className="inline-flex items-center gap-1 text-cream/75 hover:text-sunshine transition-colors group"
                  >
                    <span>{category}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-sunshine mb-4">
              Customer Support
            </h3>
            <ul className="space-y-3 text-sm text-cream/75">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-sunshine shrink-0 mt-0.5" />
                <span>hello@suncart.store</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-sunshine shrink-0 mt-0.5" />
                <span>+1 (800) 555-0194</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-sunshine shrink-0 mt-0.5" />
                <span>410 Coastal Promenade, Santa Monica, CA</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-cream/55">
              Mon – Sat · 9:00 AM – 6:00 PM (Demo Store)
            </p>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-cream/12 pt-7 text-xs text-cream/60">
          <p>© {year} SunCart. All rights reserved. Crafted as a demo storefront.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-sunshine transition-colors">
              Privacy Policy
            </Link>
            <Link href="/products" className="hover:text-sunshine transition-colors">
              Shop Collection
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
