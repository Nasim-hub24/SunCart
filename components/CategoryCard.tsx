import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CategoryInfo } from "@/lib/products";

interface CategoryCardProps {
  category: CategoryInfo;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/products?category=${encodeURIComponent(category.name)}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-cream-soft border border-forest/8 product-card-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream-deep">
        <img
          src={category.image}
          alt={category.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#102B26]/65 via-[#102B26]/10 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-sunshine">
            {category.subtitle}
          </p>
          <div className="mt-1 flex items-end justify-between gap-2">
            <h3 className="font-display text-xl sm:text-2xl font-semibold leading-tight">
              {category.name}
            </h3>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream/90 text-forest transition-transform duration-300 group-hover:bg-sunshine group-hover:rotate-12">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <span className="mt-2 inline-block text-xs font-medium text-cream/85 border-b border-cream/40 pb-0.5 group-hover:border-sunshine group-hover:text-sunshine transition-colors">
            Explore
          </span>
        </div>
      </div>
    </Link>
  );
}
