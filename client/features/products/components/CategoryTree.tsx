"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

import { useNavigation } from "@/features/DesktopNavigation/hooks/useNavigation";
import type { NavigationItem } from "@/features/DesktopNavigation/types";

interface CategoryNodeProps {
  item: NavigationItem;
  pathname: string;
}

// Find Product Categories
function isProductCategory(item: NavigationItem): boolean {
  const href = item.href ?? "";

  return (
    href === "/dog" ||
    href === "/cat" ||
    href.startsWith("/dog/") ||
    href.startsWith("/cat/") ||
    item.children.some(isProductCategory)
  );
}

// Find Active Category
function isActiveBranch(
  item: NavigationItem,
  pathname: string
): boolean {
  return (
    item.href === pathname ||
    item.children.some((child) =>
      isActiveBranch(child, pathname)
    )
  );
}

// Category Item
function CategoryNode({ item, pathname }: CategoryNodeProps) {
  const children = item.children.filter(isProductCategory);
  const hasChildren = children.length > 0;
  const isActive = pathname === item.href;

  const [isOpen, setIsOpen] = useState(
    () => isActiveBranch(item, pathname)
  );

  return (
    <li>
      <div className="flex items-center justify-between gap-2 py-2.5">

        {item.href ? (
          <Link
            href={item.href}
            className={`flex-1 text-sm hover:text-[#14568F] ${
              isActive
                ? "font-bold text-[#14568F]"
                : "text-[#344C63]"
            }`}
          >
            {item.title}
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex-1 text-right text-sm text-[#344C63]"
          >
            {item.title}
          </button>
        )}

        {hasChildren && (
          <button
            type="button"
            aria-label={`زیردسته‌های ${item.title}`}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-gray-500"
          >
            <ChevronDown
              size={17}
              className={`transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      </div>

      {/* Children */}
      {hasChildren && isOpen && (
        <ul className="mr-2 border-r border-gray-200 pr-3">
          {children.map((child) => (
            <CategoryNode
              key={child.id}
              item={child}
              pathname={pathname}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

// Main Component
export default function CategoryTree() {
  const pathname = usePathname();
  const { data, isLoading, isError } = useNavigation();

  const categories = (data ?? []).filter(isProductCategory);

  return (
    <section dir="rtl" className="w-full">
      <h2 className="mb-3 text-lg font-bold text-[#344C63]">
        دسته‌بندی محصولات
      </h2>

      <div className="mb-4 h-0.5 w-10 bg-[#14568F]" />

      {isLoading && <p>در حال دریافت دسته‌بندی‌ها...</p>}

      {isError && <p>خطا در دریافت دسته‌بندی‌ها</p>}

      <ul
        key={pathname}
        className="divide-y divide-gray-200/70"
      >
        {categories.map((item) => (
          <CategoryNode
            key={item.id}
            item={item}
            pathname={pathname}
          />
        ))}
      </ul>
    </section>
  );
}