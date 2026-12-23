import api from "@/Services/axios";

import type {
  Product,
  ProductFilters,
  ProductsResponse,
} from "../types";

// دریافت تمام محصولات
export const getProducts = async (): Promise<Product[]> => {
  const { data } = await api.get<Product[]>("/products");

  return data;
};

// دریافت محصول براساس ID
export const getProductById = async (
  id: string | number
): Promise<Product> => {
  const { data } = await api.get<Product>(`/products/${id}`);

  return data;
};

// دریافت محصول براساس Slug
export const getProductBySlug = async (
  slug: string
): Promise<Product> => {
  const { data } = await api.get<Product>(
    `/products/slug/${encodeURIComponent(slug)}`
  );

  return data;
};

// دریافت محصولات براساس شناسه دسته‌بندی
export const getProductsByCategory = async (
  categoryId: string | number
): Promise<Product[]> => {
  const { data } = await api.get<Product[]>(
    `/products/category/${categoryId}`
  );

  return data;
};

// دریافت محصولات براساس مسیر دسته‌بندی
export const getProductsByCategoryHref = async (
  href: string
): Promise<Product[]> => {
  const { data } = await api.get<Product[]>(
    "/products/category-href",
    {
      params: { href },
    }
  );

  return data;
};

// جستجوی محصولات
export const searchProducts = async (
  search: string
): Promise<Product[]> => {
  const { data } = await api.get<Product[]>(
    "/products/search",
    {
      params: { search },
    }
  );

  return data;
};

// دریافت محصولات تخفیف‌دار
export const getDiscountedProducts = async (): Promise<Product[]> => {
  const { data } = await api.get<Product[]>(
    "/products/discounted"
  );

  return data;
};

// فیلتر، مرتب‌سازی و صفحه‌بندی محصولات
export const filterProducts = async (
  filters: ProductFilters = {}
): Promise<ProductsResponse> => {
  const { data } = await api.get<ProductsResponse>(
    "/products/filter",
    {
      params: filters,
    }
  );

  return data;
};

// دریافت تمام برندها
export const getBrands = async (): Promise<string[]> => {
  const { data } = await api.get<string[]>(
    "/products/brands"
  );

  return data;
};
// دریافت محصولات پیشنهاد شگفت‌انگیز
export const getAmazingDeals = async (
  page: number = 1,
  limit: number = 5
): Promise<ProductsResponse> => {
  const { data } = await api.get<ProductsResponse>(
    "/products/amazing-deals",
    {
      params: { page, limit },
    }
  );

  return data;
};