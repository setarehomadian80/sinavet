"use client";

import { useState } from "react";

import { useAmazingDeals } from "@/features/products/hooks/useProducts";
import SaleProductsGrid from "./SaleProductsGrid";
import SalePagination from "./SalePagination";

const PRODUCTS_PER_PAGE = 30;

export default function SalePage() {
  // Current Page
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch Discounted Products
  const { data, isLoading, isError } = useAmazingDeals(
    currentPage,
    PRODUCTS_PER_PAGE,
  );

  const products = data?.products ?? [];
  const pagination = data?.pagination;

  return (
    <main
      dir="rtl"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-12"
    >
      {/* Loading */}
      {isLoading && (
        <div className="py-20 text-center text-gray-500">
          در حال دریافت محصولات...
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="py-20 text-center text-red-500">
          دریافت محصولات با خطا مواجه شد.
        </div>
      )}

      {/* Products */}
      {!isLoading && !isError && (
        <>
          {products.length > 0 ? (
            <>
              <SaleProductsGrid products={products} />

              {/* Pagination */}
              {pagination && (
                <SalePagination
                  currentPage={currentPage}
                  totalPages={pagination.totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </>
          ) : (
            <div className="py-20 text-center text-gray-500">
              محصول تخفیف‌داری وجود ندارد.
            </div>
          )}
        </>
      )}
    </main>
  );
}
