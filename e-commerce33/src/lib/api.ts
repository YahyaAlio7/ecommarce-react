import { cacheLife } from "next/cache";
import type { ApiList, Brand, Category, Product } from "@/types/product";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://ecommerce.routemisr.com").replace(/\/$/, "");

type ProductFilters = { page?: number; limit?: number; keyword?: string; sort?: string; categoryId?: string; brandId?: string };

async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/api/v1/${path}`);
  if (!response.ok) throw new Error(`Route API request failed (${response.status})`);
  return response.json() as Promise<T>;
}

export async function getProducts(filters: ProductFilters = {}): Promise<ApiList<Product>> {
  "use cache";
  cacheLife("hours");
  const query = new URLSearchParams();
  if (filters.page) query.set("page", String(filters.page));
  if (filters.limit) query.set("limit", String(filters.limit));
  if (filters.keyword) query.set("keyword", filters.keyword);
  if (filters.sort) query.set("sort", filters.sort);
  if (filters.categoryId) query.set("category[in]", filters.categoryId);
  if (filters.brandId) query.set("brand", filters.brandId);
  const suffix = query.size ? `?${query.toString()}` : "";
  return apiGet<ApiList<Product>>(`products${suffix}`);
}

export async function getProduct(id: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  try {
    const response = await apiGet<{ data: Product }>(`products/${encodeURIComponent(id)}`);
    return response.data;
  } catch {
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");
  const response = await apiGet<ApiList<Category>>("categories");
  return response.data;
}

export async function getBrands(): Promise<Brand[]> {
  "use cache";
  cacheLife("hours");
  const response = await apiGet<ApiList<Brand>>("brands");
  return response.data;
}

export async function getCategory(id: string): Promise<Category | null> {
  "use cache";
  cacheLife("hours");
  try { const response = await apiGet<{ data: Category }>(`categories/${encodeURIComponent(id)}`); return response.data; } catch { return null; }
}

export async function getBrand(id: string): Promise<Brand | null> {
  "use cache";
  cacheLife("hours");
  try { const response = await apiGet<{ data: Brand }>(`brands/${encodeURIComponent(id)}`); return response.data; } catch { return null; }
}
