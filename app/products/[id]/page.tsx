import React from "react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { ensureAuthTables, getAuth } from "@/lib/auth";
import { getProductById, getRelatedProducts } from "@/lib/products";
import { ProductDetailsClient } from "@/components/ProductDetailsClient";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailsPageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;

  // Server-side route protection via BetterAuth
  await ensureAuthTables();
  const session = await getAuth().api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/products/${id}`)}`);
  }

  const product = getProductById(id);
  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);

  return (
    <div className="bg-cream py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        <ProductDetailsClient product={product} />

        {/* Related essentials */}
        {related.length > 0 && (
          <section className="border-t border-forest/10 pt-14">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest/70">
                Complete the Look
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-forest">
                You Might Also Love
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
