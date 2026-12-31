import productsData from "@/data/products.json";

export type ProductCategory =
  | "Sunglasses"
  | "Summer Fashion"
  | "Skincare"
  | "Beach Accessories";

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  rating: number;
  stock: number;
  description: string;
  image: string;
  category: ProductCategory;
  popular: boolean;
  isOnSale: boolean;
  highlights: string[];
}

export interface CategoryInfo {
  name: ProductCategory;
  subtitle: string;
  image: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    name: "Sunglasses",
    subtitle: "UV400 sculpted frames",
    image: "/images/prod-aviator-shades.jpg",
  },
  {
    name: "Summer Fashion",
    subtitle: "Airy organic linen",
    image: "/images/prod-coral-shorts.jpg",
  },
  {
    name: "Skincare",
    subtitle: "Sheer botanical SPF",
    image: "/images/prod-aftersun.jpg",
  },
  {
    name: "Beach Accessories",
    subtitle: "Woven resort essentials",
    image: "/images/prod-sun-hat.jpg",
  },
];

export const SAMPLE_BRANDS = [
  {
    name: "SunShade",
    category: "Eyewear Studio",
    description: "Small-batch acetate frames crafted for golden-hour clarity.",
    monogram: "SS",
  },
  {
    name: "Solara Linen",
    category: "Resort Apparel",
    description: "Breathable European flax silhouettes in sun-washed hues.",
    monogram: "SL",
  },
  {
    name: "DewDrop SPF",
    category: "Sun Skincare",
    description: "Reef-conscious botanical protection with weightless texture.",
    monogram: "DD",
  },
  {
    name: "Tide & Woven",
    category: "Beach Goods",
    description: "Hand-loomed textiles, raffia totes, and shade-first hats.",
    monogram: "TW",
  },
];

const products = productsData as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getPopularProducts(): Product[] {
  return products.filter((p) => p.popular);
}

export function getProductById(id: string | number): Product | undefined {
  const numericId = Number(id);
  if (!Number.isInteger(numericId)) return undefined;
  return products.find((p) => p.id === numericId);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = products.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getDiscountPercent(product: Product): number {
  if (!product.originalPrice || product.originalPrice <= product.price) return 0;
  return Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
}
