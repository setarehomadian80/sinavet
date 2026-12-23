"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ChevronDown } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { useNavigation } from "@/features/DesktopNavigation/hooks/useNavigation";
import type { NavigationItem } from "@/features/DesktopNavigation/types";

import SearchBox from "./SearchBox";

type MobileMenuItemProps = {
  item: NavigationItem;
  level?: number;
  onNavigate: () => void;
};

function MobileMenuItem({
  item,
  level = 0,
  onNavigate,
}: MobileMenuItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const hasChildren = item.children?.length > 0;
  const isActive = item.href === pathname;

  return (
    <li>
      {hasChildren ? (
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`
            flex w-full items-center justify-between
            text-right transition-colors
            hover:text-[#216EAE]
            ${isOpen ? "text-[#216EAE]" : ""}
          `}
        >
          <span>{item.title}</span>

          <ChevronDown
            size={16}
            className={`
              shrink-0 transition-transform duration-200
              ${isOpen ? "rotate-180" : ""}
            `}
          />
        </button>
      ) : item.href ? (
        <Link
          href={item.href}
          onClick={onNavigate}
          aria-current={isActive ? "page" : undefined}
          className={`
            block transition-colors hover:text-[#216EAE]
            ${isActive ? "font-medium text-[#216EAE]" : ""}
          `}
        >
          {item.title}
        </Link>
      ) : (
        <span>{item.title}</span>
      )}

      {hasChildren && isOpen && (
        <ul
          className={`
            mt-4 space-y-4 border-r border-gray-200
            pr-3
            ${level === 0 ? "text-sm" : "text-[13px] text-gray-500"}
          `}
        >
          {item.children.map((child) => (
            <MobileMenuItem
              key={child.id}
              item={child}
              level={level + 1}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const {
    data: navigation = [],
    isLoading,
    isError,
    refetch,
  } = useNavigation();

  const closeMenu = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="باز کردن منو"
          className="lg:hidden"
        >
          <Menu size={24} />
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        dir="rtl"
        className="w-70 overflow-y-auto px-4 py-6
         scrollbar-none [&::-webkit-scrollbar]:hidden
        "
      >
        <SheetHeader className="mt-10">
          <SheetTitle className="sr-only">
            منوی اصلی سایت
          </SheetTitle>

          <SearchBox />
        </SheetHeader>

        <nav
          aria-label="منوی موبایل"
          className="mt-2"
        >
          {isLoading ? (
            <div className="animate-pulse space-y-5">
              {Array.from({ length: 9 }).map((_, index) => (
                <div
                  key={index}
                  className="h-4 w-3/4 rounded bg-gray-200"
                />
              ))}
            </div>
          ) : isError ? (
            <div className="space-y-3 text-sm">
              <p className="text-gray-500">
                خطا در دریافت منوها
              </p>

              <button
                type="button"
                onClick={() => refetch()}
                className="text-[#216EAE]"
              >
                تلاش مجدد
              </button>
            </div>
          ) : (
            <ul className="space-y-5 text-sm">
              {navigation.map((item) => (
                <MobileMenuItem
                  key={item.id}
                  item={item}
                  onNavigate={closeMenu}
                />
              ))}

              <li>
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="block transition-colors hover:text-[#216EAE]"
                >
                  ورود / عضویت
                </Link>
              </li>
            </ul>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}