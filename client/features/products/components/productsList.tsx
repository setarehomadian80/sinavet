"use client";

import { useProductsByCategoryHref } from "../hooks/useProducts";
import ProductCard from "./ProductCard";

interface ProductListProps {
  href: string;
}

export default function ProductList({
  href,
}: ProductListProps) {
  const {
    data: products = [],
    isLoading,
    isError,
    refetch,
  } = useProductsByCategoryHref(href);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-80 animate-pulse rounded-xl bg-gray-100"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-4 py-12">
        <p className="text-sm text-red-500">
          خطا در دریافت محصولات
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-lg border px-4 py-2 text-sm"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-12 text-center text-gray-500">
        محصولی در این دسته‌بندی وجود ندارد.
      </div>
    );
  }

  return (
    <section className="w-full">
      <div className="mb-4 text-sm text-gray-500">
        {products.length.toLocaleString("fa-IR")} محصول
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}