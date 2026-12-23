"use client";

import { useQuery } from "@tanstack/react-query";

import {
  getProducts,
  getProductById,
  getProductBySlug,
  getProductsByCategory,
  getProductsByCategoryHref,
  searchProducts,
  getDiscountedProducts,
  filterProducts,
  getBrands,
  getAmazingDeals
} from "../api/productApi";

import type { ProductFilters } from "../types";

// دریافت تمام محصولات
export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
};

// دریافت محصول براساس ID
export const useProductById = (id: string | number) => {
  return useQuery({
    queryKey: ["products", "id", id],
    queryFn: () => getProductById(id),
    enabled: !!id,
  });
};

// دریافت محصول براساس Slug
export const useProductBySlug = (slug: string) => {
  return useQuery({
    queryKey: ["products", "slug", slug],
    queryFn: () => getProductBySlug(slug),
    enabled: !!slug,
  });
};

// دریافت محصولات براساس شناسه دسته‌بندی
export const useProductsByCategory = (
  categoryId: string | number
) => {
  return useQuery({
    queryKey: ["products", "category", categoryId],
    queryFn: () => getProductsByCategory(categoryId),
    enabled: !!categoryId,
  });
};

// دریافت محصولات براساس مسیر دسته‌بندی
export const useProductsByCategoryHref = (href: string) => {
  return useQuery({
    queryKey: ["products", "category-href", href],
    queryFn: () => getProductsByCategoryHref(href),
    enabled: !!href,
  });
};

// جستجوی محصولات
export const useSearchProducts = (search: string) => {
  return useQuery({
    queryKey: ["products", "search", search],
    queryFn: () => searchProducts(search.trim()),
    enabled: search.trim().length > 0,
  });
};

// دریافت محصولات تخفیف‌دار
export const useDiscountedProducts = () => {
  return useQuery({
    queryKey: ["products", "discounted"],
    queryFn: getDiscountedProducts,
  });
};

// فیلتر، مرتب‌سازی و صفحه‌بندی
export const useFilteredProducts = (
  filters: ProductFilters = {}
) => {
  return useQuery({
    queryKey: ["products", "filter", filters],
    queryFn: () => filterProducts(filters),
  });
};

// دریافت تمام برندها
export const useBrands = () => {
  return useQuery({
    queryKey: ["products", "brands"],
    queryFn: getBrands,
  });
};


export const useAmazingDeals  = (
  page : number = 1,
  limit : number = 5
) => {
  return useQuery({
    queryKey: ["products" , "amazing-deals" , page , limit],
    queryFn: () => getAmazingDeals(page, limit)
  })
}