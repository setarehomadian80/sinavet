"use client";

import { ChevronDown } from "lucide-react";
import type { ProductFilters } from "../types";

type SortValue = NonNullable<ProductFilters["sort"]>;

interface SortOption {
  value: SortValue;
  label: string;
}

interface ProductSortProps {
  value?: SortValue;
  options: SortOption[];
  onChange: (value: SortValue | undefined) => void;
}

export default function ProductSort({
  value,
  options,
  onChange,
}: ProductSortProps) {
  return (
    <div dir="rtl" className="relative w-full sm:w-64">
      <select
        aria-label="مرتب‌سازی محصولات"
        value={value ?? ""}
        onChange={(event) => {
          const selected = options.find(
            (option) => option.value === event.target.value
          );

          onChange(selected?.value);
        }}
        className="
          h-11 w-full cursor-pointer appearance-none
          rounded-lg border border-white/20
          bg-white/15 py-2 pl-9 pr-4
          text-sm font-medium text-white
          outline-none transition-colors
          hover:bg-white/20
        "
      >
        <option value="" className="bg-white text-gray-700">
          مرتب‌سازی پیش‌فرض
        </option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-white text-gray-700"
          >
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={18}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white"
      />
    </div>
  );
}