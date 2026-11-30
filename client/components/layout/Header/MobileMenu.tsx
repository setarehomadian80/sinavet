"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
} from "@/components/ui/sheet";
import SearchBox from "./SearchBox";

const menuItems = [
  { title: "خانه", href: "/" },
  { title: "درباره ما", href: "/about" },
  { title: "سگ", href: "/dogs" },
  { title: "گربه", href: "/cats" },
  { title: "بلاگ", href: "/blog" },
  { title: "مشاوره با دامپزشک", href: "/vet" },
  { title: "گالری", href: "/gallery" },
  { title: "تماس با ما", href: "/contact" },
  { title: "تخفیف‌ها", href: "/discounts" },
  { title: "ورود / عضویت", href: "/login" },
];

export default function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button type="button" aria-label="باز کردن منو">
          <Menu size={24} />
        </button>
      </SheetTrigger>

      <SheetContent side="right" dir="rtl" className="w-[280px] px-4 py-6">
        <SheetHeader className="mt-10">
          <SearchBox />
        </SheetHeader>

        <nav className="mt-2">
          <ul className="space-y-5 text-sm">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block transition-colors"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
