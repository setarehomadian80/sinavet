"use client";

import Link from "next/link";
import ProductCard from "@/features/products/components/ProductCard";
import { useFilteredProducts } from "@/features/products/hooks/useProducts";

export default function LatestProducts() {
  const { data, isLoading, isError } = useFilteredProducts({
    sort: "newest",
    page: 1,
    limit: 5,
  });

  const products = data?.products ?? [];

  if (isLoading || isError || products.length === 0) {
    return null;
  }

  return (
    <section dir="rtl" className="w-full min-w-0 px-3 py-10 sm:px-5">
      <div className="min-w-0 rounded-[25px] bg-[#14568F] px-4 py-5 sm:px-6 lg:px-10 lg:py-7">

        {/* Header */}
        <div className="mb-4 flex items-center justify-between gap-3">

          <h2 className="text-base font-bold text-white sm:text-xl lg:text-3xl">
            جدیدترین محصولات
          </h2>

          <Link
            href="/products"
            className="flex shrink-0 items-center gap-2 text-xs font-bold text-white sm:text-sm"
          >
            همه محصولات

            <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
              <path
                d="M6 1L1 6L6 11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Products */}
        <div
          className="
            grid w-full min-w-0
            grid-flow-col grid-rows-1
            auto-cols-[calc((100%_-_12px)/2)]
            sm:auto-cols-[calc((100%_-_32px)/3)]
            lg:auto-cols-[calc((100%_-_60px)/4)]
            xl:auto-cols-[calc((100%_-_80px)/5)]
            items-stretch
            gap-3 sm:gap-4 lg:gap-5
            overflow-x-auto
            snap-x snap-mandatory
            scrollbar-none
            [&::-webkit-scrollbar]:hidden
          "
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="
                relative flex min-w-0 flex-col
                snap-start overflow-hidden
                rounded-2xl bg-white

                [&_article]:flex-1
                [&_article]:min-h-0
                [&_article]:h-auto
                [&_article]:pt-0
                [&_article]:pb-3

                [&_.aspect-square]:aspect-[3/2]
                [&_.aspect-square_img]:object-contain
              "
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}