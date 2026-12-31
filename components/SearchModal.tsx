"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, Star } from "lucide-react";
import { getAllProducts } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const allProducts = useMemo(() => getAllProducts(), []);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProducts.slice(0, 4);
    return allProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query, allProducts]);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    onClose();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search SunCart"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close search"
        className="fixed inset-0 bg-forest-dark/45 backdrop-blur-[2px] cursor-pointer"
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-cream border border-forest/15 shadow-2xl animate__animated animate__fadeInDown animate__faster">
        <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-forest/10 px-5 py-4">
          <Search className="h-5 w-5 text-forest shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sunglasses, linen shirts, SPF, beach totes..."
            autoFocus
            className="w-full bg-transparent text-base text-forest placeholder:text-ink-muted/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search modal"
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-forest/8 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted mb-3">
            {query.trim() ? `Matches (${matches.length})` : "Popular Essentials"}
          </p>

          {matches.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-lg text-forest">
                No products found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Try searching for sunglasses, linen, sunscreen, or tote.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {matches.slice(0, 6).map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-2xl bg-cream-soft p-2.5 border border-forest/8 hover:border-forest/25 transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-14 w-14 rounded-xl object-cover bg-white shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-semibold text-forest">
                      {product.name}
                    </p>
                    <p className="text-xs text-ink-muted">{product.category}</p>
                    <div className="mt-0.5 flex items-center gap-2 text-xs">
                      <span className="font-bold text-forest">
                        {formatPrice(product.price)}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-ink-muted">
                        <Star className="h-3 w-3 fill-sunshine text-sunshine" />
                        {product.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-forest/10 flex justify-end">
            <Link
              href={query.trim() ? `/products?q=${encodeURIComponent(query.trim())}` : "/products"}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-light"
            >
              <span>View all products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
