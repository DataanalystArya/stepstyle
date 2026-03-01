import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StoreInfo {
    tagline: string;
    name: string;
    whatsapp: string;
}
export interface Product {
    id: bigint;
    featured: boolean;
    inStock: boolean;
    name: string;
    description: string;
    sizes: Array<string>;
    discount: bigint;
    category: string;
    brand: string;
    rating: number;
    isNew: boolean;
    price: number;
    reviewCount: bigint;
}
export interface backendInterface {
    getAllProducts(): Promise<Array<Product>>;
    getBrands(): Promise<Array<string>>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getInStockProducts(): Promise<Array<Product>>;
    getNewArrivals(): Promise<Array<Product>>;
    getProductById(productId: bigint): Promise<Product>;
    getProductsByBrand(brand: string): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    getProductsByMultipleCategories(categories: Array<string>): Promise<Array<Product>>;
    getProductsByPriceRange(minPrice: number, maxPrice: number): Promise<Array<Product>>;
    getProductsBySize(size: string): Promise<Array<Product>>;
    getProductsOnDiscount(): Promise<Array<Product>>;
    getStoreInfo(): Promise<StoreInfo>;
    searchProducts(keyword: string): Promise<Array<Product>>;
}
