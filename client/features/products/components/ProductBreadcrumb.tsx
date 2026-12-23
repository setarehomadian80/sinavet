"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useNavigation } from "@/features/DesktopNavigation/hooks/useNavigation";
import type { NavigationItem } from "@/features/DesktopNavigation/types";

function findBreadcrumb(
  items: NavigationItem[],
  pathname: string
): NavigationItem[] {
  for (const item of items) {
    if (item.href === pathname) {
      return [item];
    }

    const childPath = findBreadcrumb(item.children, pathname);

    if (childPath.length > 0) {
      return [item, ...childPath];
    }
  }

  return [];
}

export default function ProductBreadcrumb() {
  const pathname = usePathname();
  const { data } = useNavigation();

  const breadcrumbs = findBreadcrumb(data ?? [], pathname);

  return (
    <nav
      dir="rtl"
      aria-label="مسیر صفحه"
      className="flex flex-wrap items-center gap-3 text-sm text-white sm:text-base"
    >
      <Link href="/" className="hover:text-white/70">
        خانه
      </Link>

      {breadcrumbs.map((item, index) => {
        const isLast = index === breadcrumbs.length - 1;

        return (
          <div key={item.id} className="flex items-center gap-3">
            <span className="text-white/40">/</span>

            {isLast || !item.href ? (
              <span className={isLast ? "font-bold" : ""}>
                {item.title}
              </span>
            ) : (
              <Link
                href={item.href}
                className="hover:text-white/70"
              >
                {item.title}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}