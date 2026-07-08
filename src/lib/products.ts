import productsData from "../data/products.generated.json";

export type ProductSpecs = Record<string, string>;

export type Product = {
  code: string;
  slug: string;
  title: string;
  shortTitle?: string;
  collection: string;
  category?: string;
  styleTags?: string[];
  priceUSD: number;
  mainImage: string;
  images: string[];
  infoImage?: string;
  description: string;
  availabilityText: string;
  specs: ProductSpecs;
  highlights?: string[];
  notes?: string[];
  needsReview?: boolean;
  internalSupplierCode?: string;
};

const products = productsData as Product[];

export function getProducts() {
  return products;
}

export function getFeaturedProducts(limit = 8) {
  return products.slice(0, limit);
}

export function getCollections() {
  return Array.from(new Set(products.map((product) => product.collection))).sort();
}

export function getCategories() {
  return Array.from(
    new Set(products.map((product) => product.category).filter(Boolean) as string[])
  ).sort();
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatUSD(price: number) {
  return `$${Math.round(price)}`;
}
