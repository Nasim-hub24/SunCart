"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const {
    items,
    subtotal,
    totalItems,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  function handleCheckout() {
    toast.success("Demo order placed! Thank you for shopping with SunCart.");
    clearCart();
    closeCart();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={closeCart}
        aria-label="Close shopping bag"
        className="fixed inset-0 bg-forest-dark/45 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl animate__animated animate__slideInRight animate__faster">
        <div className="flex items-center justify-between border-b border-forest/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-forest" />
            <h2 className="font-display text-xl font-semibold text-forest">
              Your Bag
            </h2>
            <span className="rounded-full bg-sunshine/40 px-2.5 py-0.5 text-xs font-semibold text-forest">
              {totalItems}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-forest/8 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-forest/8 text-forest mb-4">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="font-display text-xl font-semibold text-forest">
                Your bag is empty
              </h3>
              <p className="mt-2 text-sm text-ink-muted max-w-xs">
                Explore our summer edit for UV sunglasses, linen outfits, and
                coastal skincare.
              </p>
              <Link
                href="/products"
                onClick={closeCart}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-light transition-colors"
              >
                <span>Browse Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 rounded-2xl bg-cream-soft p-3 border border-forest/8"
                >
                  <Link
                    href={`/products/${product.id}`}
                    onClick={closeCart}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${product.id}`}
                        onClick={closeCart}
                        className="truncate font-display text-base font-semibold text-forest hover:underline"
                      >
                        {product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-ink-muted hover:text-forest transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-ink-muted">{product.brand}</p>

                    <div className="mt-auto pt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-1 rounded-full border border-forest/15 bg-white px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full text-forest hover:bg-forest/8 cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-semibold text-forest">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          disabled={quantity >= product.stock}
                          aria-label="Increase quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full text-forest hover:bg-forest/8 disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-forest">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer checkout summary */}
        {items.length > 0 && (
          <div className="border-t border-forest/10 bg-cream-soft px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span className="font-semibold text-forest">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>Shipping</span>
                <span className="font-medium text-forest">
                  {subtotal >= 60 ? "Free" : "$6"}
                </span>
              </div>
              <div className="flex justify-between border-t border-forest/10 pt-2 text-base font-bold text-forest">
                <span>Estimated Total</span>
                <span>{formatPrice(subtotal + (subtotal >= 60 ? 0 : 6))}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-full bg-forest py-3.5 text-sm font-semibold text-cream hover:bg-forest-light transition-colors cursor-pointer"
            >
              Demo Checkout
            </button>
            <p className="text-center text-[11px] text-ink-muted">
              Complimentary shipping on demo orders over $60.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
