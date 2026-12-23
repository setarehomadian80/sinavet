"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

import { useNavigation } from "../hooks/useNavigation";
import type { NavigationItem } from "../types";

type MegaMenuProps = {
  categories: NavigationItem[];
};

// Mega Menu
function MegaMenu({ categories }: MegaMenuProps) {
    console.log("Categories:", categories);

  return (
    <div
      className="
        invisible absolute right-0 top-full z-50
        opacity-0 transition-all duration-200
        group-hover:visible group-hover:opacity-100
        group-focus-within:visible
        group-focus-within:opacity-100
      "
    >
      {/* Arrow */}
      <div
        className="
          absolute -top-1.75 right-10 z-10
          size-3.5 rotate-45 border-l border-t
          border-[#216EAE] bg-white
        "
      />

      {/* Mega Menu Content */}
      <div
        className="
          flex w-max max-w-150
          rounded-xl border-2 border-[#216EAE]
          bg-white py-3 shadow-md
        "
      >
        {categories.map((category, index) => (
          <div
            key={category.id}
            className={`
              min-w-45 px-6
              ${index !== 0 ? "border-r border-gray-200" : ""}
            `}
          >
            {/* Category Title */}
            <h3 
            className="mb-3 
            text-base 
            font-bold 
            cursor-pointer
            text-black">
              {category.href ? (
                <Link
                  href={category.href}
                  className="transition-colors hover:text-[#216EAE]"
                >
                  {category.title}
                </Link>
              ) : (
                category.title
              )}
            </h3>

            {/* Category Children */}
            <ul>
              {category.children?.map((child) => (
                <li key={child.id}>
                  <Link
                    href={child.href ?? "#"}
                    className="
                      block whitespace-nowrap py-1
                      text-[17px] font-normal text-[#777777]
                      transition-colors hover:text-[#216EAE]
                    "
                  >
                    {child.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// Navigation
export default function Navigation() {
  const pathname = usePathname();

  const { data: navigation = [], isLoading, isError } = useNavigation();

  // Loading State
  if (isLoading) {
    return <div className="hidden h-14.5 w-full bg-[#216EAE] lg:block" />;
  }

  // Error State
  if (isError) {
    return <div className="hidden h-14.5 w-full bg-[#216EAE] lg:block" />;
  }

  return (
    <nav
      dir="rtl"
      aria-label="منوی اصلی سایت"
      className="
        relative z-50 hidden w-full
        bg-[#216EAE] lg:block
      "
    >
      <div className="mx-auto max-w-360 px-8">
        <ul className="flex items-center">
          {navigation.map((item) => {
            const hasChildren = item.children?.length > 0;
            const isActive = item.href === pathname;

            return (
              <li key={item.id} className="group relative">
                {hasChildren ? (
                  <button
                    type="button"
                    className="
                      flex h-14.5 items-center gap-1
                      px-5 text-base font-bold text-white/80
                      transition-colors hover:bg-[#104E90]
                      hover:text-white xl:px-7
                    "
                  >
                    {item.title}

                    <ChevronDown size={16} className="opacity-60" />
                  </button>
                ) : (
                  <Link
                    href={item.href ?? "#"}
                    aria-current={isActive ? "page" : undefined}
                    className={`
                      flex h-14.5 items-center px-5
                      text-base font-bold transition-colors
                      hover:bg-[#104E90] hover:text-white
                      xl:px-7
                      ${isActive ? "bg-[#104E90] text-white" : "text-white/80"}
                    `}
                  >
                    {item.title}
                  </Link>
                )}

                {/* Render Mega Menu */}
                {hasChildren && <MegaMenu categories={item.children} />}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
