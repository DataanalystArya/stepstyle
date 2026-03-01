import { useQuery } from "@tanstack/react-query";
import type { Product, StoreInfo } from "../backend.d.ts";
import {
  ALL_PRODUCTS,
  FEATURED_PRODUCTS,
  NEW_ARRIVALS,
} from "../data/products";
import { STORE_INFO } from "../data/store";

export function useGetAllProducts() {
  return useQuery<Product[]>({
    queryKey: ["products", "all"],
    queryFn: async () => ALL_PRODUCTS,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useGetFeaturedProducts() {
  return useQuery<Product[]>({
    queryKey: ["products", "featured"],
    queryFn: async () => FEATURED_PRODUCTS,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useGetNewArrivals() {
  return useQuery<Product[]>({
    queryKey: ["products", "newArrivals"],
    queryFn: async () => NEW_ARRIVALS,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useGetBrands() {
  return useQuery<string[]>({
    queryKey: ["brands"],
    queryFn: async () => [...new Set(ALL_PRODUCTS.map((p) => p.brand))],
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useGetProductsByCategory(category: string) {
  return useQuery<Product[]>({
    queryKey: ["products", "category", category],
    queryFn: async () =>
      ALL_PRODUCTS.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase(),
      ),
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useGetProductsByPriceRange(minPrice: number, maxPrice: number) {
  return useQuery<Product[]>({
    queryKey: ["products", "price", minPrice, maxPrice],
    queryFn: async () =>
      ALL_PRODUCTS.filter((p) => p.price >= minPrice && p.price <= maxPrice),
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useSearchProducts(keyword: string) {
  return useQuery<Product[]>({
    queryKey: ["products", "search", keyword],
    queryFn: async () => {
      if (!keyword.trim()) return [];
      const q = keyword.toLowerCase();
      return ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q),
      );
    },
    enabled: !!keyword.trim(),
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useGetProductById(productId: bigint | null) {
  return useQuery<Product | null>({
    queryKey: ["products", "id", productId?.toString()],
    queryFn: async () => {
      if (productId === null) return null;
      return ALL_PRODUCTS.find((p) => p.id === productId) ?? null;
    },
    enabled: productId !== null,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useGetStoreInfo() {
  return useQuery<StoreInfo | null>({
    queryKey: ["storeInfo"],
    queryFn: async () => STORE_INFO,
    staleTime: Number.POSITIVE_INFINITY,
  });
}
