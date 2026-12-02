import Image from "next/image";
import Link from "next/link";

import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const price = Number(product.price);
  const discountPrice = Number(product.discount_price);

  const hasDiscount =
    product.has_discount &&
    product.discount_price !== null &&
    discountPrice < price &&
    price > 0;

  const finalPrice = hasDiscount ? discountPrice : price;

  const isDog = product.categories.some((category) =>
    category.href.startsWith("/dog/")
  );

  const isCat = product.categories.some((category) =>
    category.href.startsWith("/cat/")
  );

  const categoryTitle =
    isDog && isCat
      ? "سگ و گربه"
      : isDog
        ? "سگ"
        : isCat
          ? "گربه"
          : product.categories[0]?.title || "";

  return (
    <article
      dir="rtl"
      className="flex h-full w-full flex-col items-center bg-[#F3F8F9] p-3 text-center"
    >
      {/* Product Image */}
      <Link
        href={`/products/${product.slug}`}
        className="block w-full"
      >
        <div className="relative aspect-[5/6] w-full overflow-hidden rounded-[20px] bg-white">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-contain p-5"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-gray-400">
              تصویر موجود نیست
            </div>
          )}
        </div>
      </Link>

      {/* Category */}
      <span className="mt-3 text-xs text-[#8A8A8A]">
        {categoryTitle}
      </span>

      {/* Product Name */}
      <Link
        href={`/products/${product.slug}`}
        className="mt-1"
      >
        <h3 className="line-clamp-2 min-h-12 text-sm font-medium leading-6 text-[#344C63] sm:text-base">
          {product.name}
        </h3>
      </Link>

      {/* Price */}
      <div className="mt-auto flex flex-col items-center">
        {product.is_available ? (
          <>
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through">
                {price.toLocaleString("fa-IR")} تومان
              </span>
            )}

            <span className="text-base font-bold text-black sm:text-lg">
              {finalPrice.toLocaleString("fa-IR")} تومان
            </span>
          </>
        ) : (
          <span className="text-sm text-gray-500">
            ناموجود
          </span>
        )}
      </div>

      {/* Add To Cart */}
      <button
        type="button"
        disabled={!product.is_available}
        className="mt-3 rounded-[10px] border-2 border-[#14568F] px-4 py-1.5 text-xs font-medium text-[#14568F] transition-colors hover:bg-[#14568F] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
      >
        افزودن به سبد خرید
      </button>
    </article>
  );
}