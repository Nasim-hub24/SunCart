"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, ShoppingBag, ArrowRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { getDiscountPercent } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/components/CartProvider";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [imgError, setImgError] = useState(false);

  const discount = getDiscountPercent(product);
  const outOfStock = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 4;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-cream-soft border border-forest/8 product-card-lift">
      {/* Image panel */}
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square w-full overflow-hidden bg-white focus:outline-none"
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-cream-deep text-ink-muted text-sm">
            Image unavailable
          </div>
        )}

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && !outOfStock && (
            <span className="rounded-full bg-sunshine px-2.5 py-1 text-[11px] font-bold tracking-wide text-forest shadow-sm">
              -{discount}% OFF
            </span>
          )}
          {outOfStock && (
            <span className="rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-cream">
              Sold Out
            </span>
          )}
          {lowStock && (
            <span className="rounded-full bg-coral/90 px-2.5 py-1 text-[11px] font-semibold text-forest">
              Only {product.stock} left
            </span>
          )}
        </div>

        {/* Quick add icon button */}
        {!outOfStock && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addItem(product, 1);
            }}
            aria-label={`Add ${product.name} to bag`}
            className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-cream/95 text-forest shadow-md opacity-95 sm:opacity-0 sm:translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-forest hover:text-cream cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
        )}
      </Link>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="truncate font-medium uppercase tracking-[0.12em]">
            {product.brand}
          </span>
          <span className="inline-flex items-center gap-1 shrink-0 font-semibold text-forest">
            <Star className="h-3.5 w-3.5 fill-sunshine text-sunshine" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/products/${product.id}`}
          className="mt-1.5 font-display text-lg font-semibold leading-snug text-forest hover:text-forest-light transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-xs text-ink-muted">{product.category}</p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-forest">
              {formatPrice(product.price)}
            </span>
            {discount > 0 && (
              <span className="text-xs text-ink-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <Link
            href={`/products/${product.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3.5 py-2 text-xs font-semibold text-cream hover:bg-forest-light transition-colors shrink-0"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
