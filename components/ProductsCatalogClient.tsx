"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, Tag, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/lib/products";
import { CATEGORIES } from "@/lib/products";

interface ProductsCatalogClientProps {
  products: Product[];
}

type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc";

export function ProductsCatalogClient({
  products,
}: ProductsCatalogClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get("category") || "All";
  const initialQuery = searchParams.get("q") || "";
  const initialSale = searchParams.get("sale") === "true";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [saleOnly, setSaleOnly] = useState(initialSale);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "All");
    setQuery(searchParams.get("q") || "");
    setSaleOnly(searchParams.get("sale") === "true");
  }, [searchParams]);

  const categoryTabs = ["All", ...CATEGORIES.map((c) => c.name)];

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = products.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory) {
        return false;
      }
      if (saleOnly && !p.isOnSale) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted.sort((a, b) => Number(b.popular) - Number(a.popular) || a.id - b.id);
    }

    return sorted;
  }, [products, selectedCategory, query, saleOnly, sortBy]);

  function clearAllFilters() {
    setSelectedCategory("All");
    setQuery("");
    setSaleOnly(false);
    setSortBy("featured");
    router.replace("/products", { scroll: false });
  }

  const hasActiveFilters =
    selectedCategory !== "All" || query.trim() !== "" || saleOnly;

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="rounded-3xl bg-cream-soft border border-forest/10 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
          {/* Search input */}
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, brands, or categories..."
              aria-label="Search products"
              className="w-full rounded-full border border-forest/15 bg-white pl-11 pr-4 py-2.5 text-sm text-forest placeholder:text-ink-muted/75 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Sale filter toggle */}
            <button
              type="button"
              onClick={() => setSaleOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold border transition-colors cursor-pointer ${
                saleOnly
                  ? "bg-sunshine border-sunshine text-forest"
                  : "bg-white border-forest/15 text-forest hover:bg-sunshine/25"
              }`}
            >
              <Tag className="h-3.5 w-3.5" />
              <span>Summer Deals</span>
            </button>

            {/* Sort dropdown */}
            <label className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white px-4 py-2 text-xs font-medium text-ink-muted">
              <SlidersHorizontal className="h-3.5 w-3.5 text-forest" />
              <span className="hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent font-semibold text-forest focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Top Rated</option>
              </select>
            </label>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {categoryTabs.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-forest text-cream shadow-xs"
                    : "bg-cream border border-forest/12 text-ink hover:border-forest/35 hover:text-forest"
                }`}
              >
                {category}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-forest/80 hover:text-forest underline underline-offset-2 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-sm text-ink-muted">
        <p>
          Showing{" "}
          <span className="font-semibold text-forest">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
          {selectedCategory !== "All" && (
            <>
              {" "}
              in <span className="font-medium text-forest">{selectedCategory}</span>
            </>
          )}
        </p>
      </div>

      {/* Product grid or empty state */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-forest/20 bg-cream-soft px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest/8 text-forest mb-4">
            <Search className="h-6 w-6" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-forest">
            No matching essentials found
          </h2>
          <p className="mt-2 text-sm text-ink-muted max-w-md mx-auto">
            We couldn&apos;t find any products matching your current search or
            filters. Try adjusting your keywords or explore the full summer
            collection.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-6 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-light transition-colors cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
