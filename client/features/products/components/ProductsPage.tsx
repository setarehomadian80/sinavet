"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import { useFilteredProducts } from "../hooks/useProducts";
import type { ProductFilters } from "../types";

import ProductCard from "./ProductCard";
import CategoryTree from "./CategoryTree";
import ProductBrands from "./ProductBrands";
import ProductBreadcrumb from "./ProductBreadcrumb";
import ProductSort from "./ProductSort";
import SalePagination from "@/features/sale/components/SalePagination";

interface ProductsPageProps {
  href?: string;
}

export default function ProductsPage({ href }: ProductsPageProps) {
  // States
  const [selectedBrand, setSelectedBrand] = useState("");
  const [sort, setSort] = useState<ProductFilters["sort"]>();
  const [currentPage, setCurrentPage] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Fetch Products
  const { data, isLoading, isError } = useFilteredProducts({
    href,
    brand: selectedBrand || undefined,
    sort,
    page: currentPage,
    limit: 32,
  });

  const products = data?.products ?? [];
  const totalPages = data?.pagination?.totalPages ?? 0;

  // Change Brand
  function handleBrandChange(brand: string) {
    setSelectedBrand(brand);
    setCurrentPage(1);
  }

  // Change Sort
  function handleSortChange(value: ProductFilters["sort"]) {
    setSort(value);
    setCurrentPage(1);
  }

  return (
    <main dir="rtl" className="w-full">
      {/* Header */}
      <div
        className="flex flex-col items-center
        justify-between gap-4 bg-[#14568F] px-5 py-5
        sm:flex-row lg:px-10"
      >
        <ProductBreadcrumb />

        {/* Mobile Filter Button */}
        <div className="px-5 pt-5 lg:hidden">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            aria-expanded={isSidebarOpen}
            aria-controls="products-sidebar"
            className="flex items-center
            gap-2 rounded-lg bg-[#376FA0] px-4 py-3 text-white"
          >
            <Menu size={22} />
            <span>فیلتر محصولات</span>
          </button>
        </div>

        <ProductSort
          value={sort}
          onChange={handleSortChange}
          options={[
            { value: "newest", label: "جدیدترین محصولات" },
            { value: "oldest", label: "قدیمی‌ترین محصولات" },
            { value: "cheapest", label: "ارزان‌ترین" },
            { value: "most_expensive", label: "گران‌ترین" },
            { value: "highest_rating", label: "بالاترین امتیاز" },
            { value: "max_discount", label: "بیشترین تخفیف" },
          ]}
        />
      </div>

      {/* Main Layout */}
      <div className="flex flex-col gap-8 px-5 py-8 lg:flex-row lg:items-start lg:px-10">

        {/* Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-[60] bg-black/40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Sidebar */}
        <aside
          id="products-sidebar"
          className={`
            fixed right-0 top-0 z-[70]
            flex h-dvh w-[85%] max-w-sm
            flex-col gap-8
            overflow-y-auto overscroll-contain
            bg-white p-5
            transition-transform duration-300 ease-in-out

            ${
              isSidebarOpen
                ? "visible translate-x-0"
                : "invisible translate-x-full"
            }

            lg:visible lg:translate-x-0
            lg:sticky lg:top-4 lg:z-auto
            lg:h-auto lg:w-64 lg:max-w-none
            lg:shrink-0 lg:self-start
            lg:max-h-[calc(100vh-50px)]
            lg:bg-transparent lg:p-0
          `}
        >
          {/* Close Button */}
          <div className="flex items-center justify-between lg:hidden">
            <h2 className="text-lg font-bold">
              فیلتر محصولات
            </h2>

            <button
              type="button"
              aria-label="بستن فیلتر محصولات"
              onClick={() => setIsSidebarOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          <CategoryTree />

          <ProductBrands
            selectedBrand={selectedBrand}
            onBrandChange={handleBrandChange}
          />
        </aside>

        {/* Products */}
        <section className="min-w-0 flex-1">
          {isLoading && (
            <p className="py-20 text-center">
              در حال دریافت محصولات...
            </p>
          )}

          {isError && (
            <p className="py-20 text-center text-red-500">
              خطا در دریافت محصولات
            </p>
          )}

          {!isLoading && !isError && (
            <>
              {products.length === 0 ? (
                <p className="py-20 text-center">
                  محصولی یافت نشد.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="relative min-w-0"
                    >
                      {product.has_discount &&
                        product.discount_price !== null &&
                        Number(product.discount_price) <
                          Number(product.price) &&
                        Number(product.price) > 0 && (
                          <span className="absolute right-0 top-5 z-10 rounded-md bg-[#DF3035] px-2 py-1 text-sm font-bold text-white">
                            تخفیف!
                          </span>
                        )}

                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              <SalePagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </section>
      </div>
    </main>
  );
}