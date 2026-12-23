"use client";

import { useBrands } from "../hooks/useProducts";

interface ProductBrandsProps {
  selectedBrand: string;
  onBrandChange: (brand: string) => void;
}

export default function ProductBrands({
  selectedBrand,
  onBrandChange,
}: ProductBrandsProps) {

    
  const { data, isLoading, isError } = useBrands();

  const brands = data ?? [];

  if (isLoading) return <p>در حال دریافت برندها...</p>;

  if (isError) return <p>خطا در دریافت برندها</p>;

  return (
    <section dir="rtl" className="w-full">
      <h2 className="mb-3 text-lg font-bold text-[#344C63]">
        برندها
      </h2>

      <div className="mb-4 h-0.5 w-10 bg-[#14568F]" />

      {/* All Brands */}
      <button
        type="button"
        onClick={() => onBrandChange("")}
        className="mb-2 text-sm text-[#14568F]"
      >
        همه برندها
      </button>

      {/* Brands List */}
      <ul className="divide-y divide-gray-200">
        {brands.map((brand) => (
          <li key={brand}>
            <button
              type="button"
              aria-pressed={selectedBrand === brand}
              onClick={() => onBrandChange(brand)}
              className={`w-full py-3 text-right text-sm ${
                selectedBrand === brand
                  ? "font-bold text-[#14568F]"
                  : "text-[#344C63]"
              }`}
            >
              {brand}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}