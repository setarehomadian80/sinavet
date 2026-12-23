import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function ShoppingCartButton() {
  return (
    <Link
      href="/cart"
      dir="rtl"
      className="flex items-center gap-1 text-sm 
      text-gray-700 transition"
    >
      <ShoppingCart size={22} />
      <span >۰ تومان</span>
    </Link>
  );
}