import ProductCard from "@/features/products/components/ProductCard";
import type { Product } from "@/features/products/types";

interface SaleProductsGridProps {
  products: Product[];
}

export default function SaleProductsGrid({
  products,
}: SaleProductsGridProps) {
  return (
    <div
      dir="rtl"
      className="
        grid w-full grid-cols-2
        items-stretch gap-3
        sm:grid-cols-3 sm:gap-4
        lg:grid-cols-4
        xl:grid-cols-5
        
      "
    >
      {products.map((product) => (
        <div
          key={product.id}
          className="relative 
          min-w-0 overflow-hidden 
          rounded-2xl
           shadow-[0_3px_12px_rgba(0,0,0,0.08)]
           transition-shadow duration-300
           hover:shadow-[0_6px_18px_rgba(0,0,0,0.13)]
          "
        >
          <span className="absolute right-0 top-5 z-10 rounded-md border-2 border-white bg-[#DF3035] px-2 py-1 text-xs font-bold text-white lg:text-base">
            تخفیف!
          </span>

          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}