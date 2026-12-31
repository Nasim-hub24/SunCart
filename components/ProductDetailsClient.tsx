"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Star,
  ShoppingBag,
  Check,
  ShieldCheck,
  Truck,
  Minus,
  Plus,
  Sparkles,
} from "lucide-react";
import type { Product } from "@/lib/products";
import { getDiscountPercent } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/components/CartProvider";

interface ProductDetailsClientProps {
  product: Product;
}

export function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const { addItem, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  const discount = getDiscountPercent(product);
  const outOfStock = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 4;

  function handleAddToBag() {
    if (outOfStock) return;
    addItem(product, quantity);
    openCart();
  }

  return (
    <div className="space-y-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:text-forest-light transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Products</span>
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Large product image panel */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2rem] bg-white border border-forest/10 aspect-square shadow-[0_24px_55px_-28px_rgba(23,59,53,0.22)]">
            {!imgError ? (
              <img
                src={product.image}
                alt={product.name}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-cream-deep text-ink-muted">
                Product image unavailable
              </div>
            )}

            <div className="absolute left-5 top-5 flex flex-wrap gap-2">
              {discount > 0 && !outOfStock && (
                <span className="inline-flex items-center gap-1 rounded-full bg-sunshine px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-forest shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Save {discount}%
                </span>
              )}
              {outOfStock && (
                <span className="rounded-full bg-ink/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-cream">
                  Out of Stock
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Product info */}
        <div className="lg:col-span-6 space-y-6 animate__animated animate__fadeInUp suncart-anim">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-forest/8 px-3 py-1 font-semibold uppercase tracking-[0.14em] text-forest">
                {product.category}
              </span>
              <span className="font-medium text-ink-muted uppercase tracking-[0.14em]">
                {product.brand}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-forest">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div className="inline-flex items-center gap-1.5">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${
                        star <= Math.round(product.rating)
                          ? "fill-sunshine text-sunshine"
                          : "text-forest/20"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-forest">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-xs text-ink-muted">rating</span>
              </div>

              <span className="h-1 w-1 rounded-full bg-forest/25" />

              {outOfStock ? (
                <span className="text-sm font-semibold text-coral">
                  Currently unavailable
                </span>
              ) : lowStock ? (
                <span className="text-sm font-semibold text-forest">
                  Low stock · Only {product.stock} left
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-sm font-medium text-forest">
                  <Check className="h-4 w-4 text-forest" />
                  In stock ({product.stock} available)
                </span>
              )}
            </div>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 border-y border-forest/10 py-5">
            <span className="font-display text-4xl font-semibold text-forest">
              {formatPrice(product.price)}
            </span>
            {discount > 0 && (
              <>
                <span className="text-lg text-ink-muted line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="rounded-full bg-sunshine/45 px-2.5 py-0.5 text-xs font-bold text-forest">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-base leading-relaxed text-ink">
            {product.description}
          </p>

          {/* Key highlights */}
          <ul className="space-y-2.5 pt-1">
            {product.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm text-ink"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                  <Check className="h-3 w-3" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Add to cart controls */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <div className="inline-flex items-center justify-between rounded-full border border-forest/20 bg-white px-2 py-1.5 sm:w-36">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={outOfStock || quantity <= 1}
                aria-label="Decrease quantity"
                className="flex h-9 w-9 items-center justify-center rounded-full text-forest hover:bg-forest/8 disabled:opacity-40 cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-sm font-bold text-forest">{quantity}</span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock || 1, q + 1))
                }
                disabled={outOfStock || quantity >= product.stock}
                aria-label="Increase quantity"
                className="flex h-9 w-9 items-center justify-center rounded-full text-forest hover:bg-forest/8 disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              disabled={outOfStock}
              className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-cream shadow-md hover:bg-forest-light transition-colors disabled:bg-ink/30 disabled:cursor-not-allowed cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>
                {outOfStock
                  ? "Out of Stock"
                  : `Add to Bag · ${formatPrice(product.price * quantity)}`}
              </span>
            </button>
          </div>

          {/* Care & trust badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
            <div className="flex items-start gap-3 rounded-2xl bg-cream-soft border border-forest/8 p-4">
              <Truck className="h-5 w-5 text-forest shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-forest">
                  Fast Summer Shipping
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  Complimentary over $60 on demo orders.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-cream-soft border border-forest/8 p-4">
              <ShieldCheck className="h-5 w-5 text-forest shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-forest">
                  Quality Guarantee
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  Protected member-only product view.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
