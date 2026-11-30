"use client";

import Link from "next/link";
import { Heart, UserRound, ShoppingCart } from "lucide-react";


import Logo from "./logo";
import MobileMenu from "./MobileMenu";

export default function MobileHeader() {
  return (
    <header dir="rtl" className="relative w-full bg-white lg:hidden">
      <div className="flex h-16 items-center justify-between px-4">
        {/* Menu */}

        <MobileMenu />

        {/* Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Logo />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link href="/favorites" aria-label="علاقه‌مندی‌ها">
            <Heart size={21} />
          </Link>

          <Link href="/login" aria-label="حساب کاربری">
            <UserRound size={21} />
          </Link>

          <Link href="/cart" aria-label="سبد خرید">
            <ShoppingCart size={21} />
          </Link>
        </div>
      </div>
    </header>
  );
}
