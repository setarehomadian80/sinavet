"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";

import type { Product } from "../types";

interface ProductQuickViewProps {
  product: Product;
  onClose: () => void;
  imageUrls?: string[];
  onAddToCart?: (product: Product, quantity: number) => void;
}

export default function ProductQuickView({
  product,
  onClose,
  imageUrls = [],
  onAddToCart,
}: ProductQuickViewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const images = Array.from(
    new Set(
      [product.image_url, ...imageUrls].filter(
        (image): image is string =>
          typeof image === "string" && image.length > 0
      )
    )
  );

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const price = Number(product.price);
  const discountPrice = Number(product.discount_price);

  const hasDiscount =
    product.has_discount &&
    product.discount_price !== null &&
    discountPrice < price &&
    price > 0;

  const finalPrice = hasDiscount ? discountPrice : price;

  const description =
    "description" in product &&
    typeof product.description === "string"
      ? product.description
      : "";

  const brand =
    "brand" in product &&
    typeof product.brand === "string"
      ? product.brand
      : "";

  return (
    <dialog
      ref={dialogRef}
      dir="rtl"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[90dvh] w-[94vw] max-w-[1040px]
        overflow-y-auto rounded-xl
        bg-white p-0 text-right shadow-xl
        backdrop:bg-black/60
      "
    >
      {/* Close Button */}
      <button
        type="button"
        aria-label="بستن پنجره"
        onClick={() => dialogRef.current?.close()}
        className="
          absolute left-3 top-3 z-30
          flex size-9 items-center justify-center
          rounded-full bg-gray-100 text-gray-500
          transition-colors hover:bg-gray-200
        "
      >
        <X size={21} />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-[46%_54%]">

        {/* Product Gallery */}
        <div
          className="
            relative flex min-h-[280px]
            flex-col items-center justify-center
            bg-[#F5F8FA] p-6
            md:min-h-[480px]
          "
        >
          {/* Discount Badge */}
          {hasDiscount && (
            <span className="absolute right-4 top-4 z-10 rounded-md border-2 border-white bg-[#DF3035] px-3 py-1 text-base font-bold text-white">
              تخفیف!
            </span>
          )}

          {/* Product Image */}
          <div className="relative aspect-[4/5] w-[200px] max-w-full sm:w-[240px] md:w-[280px]">
            {images.length > 0 ? (
              <Image
                src={images[activeImage] ?? images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 639px) 200px, (max-width: 767px) 240px, 280px"
                className="object-scale-down"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-gray-400">
                تصویر موجود نیست
              </div>
            )}
          </div>

          {/* Gallery Navigation */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="تصویر قبلی"
                onClick={() =>
                  setActiveImage(
                    (prev) =>
                      (prev - 1 + images.length) % images.length
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#14568F]"
              >
                <ChevronRight size={30} />
              </button>

              <button
                type="button"
                aria-label="تصویر بعدی"
                onClick={() =>
                  setActiveImage(
                    (prev) => (prev + 1) % images.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#14568F]"
              >
                <ChevronLeft size={30} />
              </button>

              {/* Gallery Dots */}
              <div className="mt-5 flex items-center gap-2">
                {images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    aria-label={`نمایش تصویر ${index + 1}`}
                    aria-current={activeImage === index}
                    onClick={() => setActiveImage(index)}
                    className={`size-2.5 rounded-full transition-colors ${
                      activeImage === index
                        ? "bg-[#14568F]"
                        : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Product Information */}
        <div className="flex min-w-0 flex-col gap-4 p-6 md:p-9 md:pt-12">

          {/* Product Name */}
          <h2
            id={titleId}
            className="text-xl font-bold leading-relaxed text-[#344C63] lg:text-2xl"
          >
            {product.name}
          </h2>

          <div className="h-1 w-10 rounded-full bg-[#14568F]" />

          {/* Price */}
          <div className="flex flex-wrap items-center gap-3">
            {hasDiscount && (
              <span className="text-base text-gray-400 line-through">
                {price.toLocaleString("fa-IR")} تومان
              </span>
            )}

            <span className="text-xl font-bold text-[#14568F] lg:text-2xl">
              {finalPrice.toLocaleString("fa-IR")} تومان
            </span>
          </div>

          {/* Description */}
          {description && (
            <p className="text-sm leading-7 text-gray-600">
              {description}
            </p>
          )}

          {/* Availability */}
          <span
            className={`text-sm font-medium ${
              product.is_available
                ? "text-green-700"
                : "text-red-500"
            }`}
          >
            {product.is_available
              ? "موجود در انبار"
              : "ناموجود"}
          </span>

          {/* Purchase Section */}
          <div className="flex flex-wrap items-center gap-3">

            {/* Quantity */}
            <div className="flex h-11 items-center overflow-hidden rounded-lg border border-gray-200">

              {/* Decrease Quantity */}
              <button
                type="button"
                aria-label="کاهش تعداد"
                disabled={quantity <= 1 || !product.is_available}
                onClick={() =>
                  setQuantity((prev) => Math.max(1, prev - 1))
                }
                className="
                  flex h-full w-9
                  items-center justify-center
                  bg-gray-50
                  transition-colors hover:bg-gray-100
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <Minus size={16} />
              </button>

              {/* Quantity Value */}
              <span className="flex h-full w-11 items-center justify-center border-x border-gray-200 text-sm">
                {quantity.toLocaleString("fa-IR")}
              </span>

              {/* Increase Quantity */}
              <button
                type="button"
                aria-label="افزایش تعداد"
                disabled={!product.is_available}
                onClick={() => setQuantity((prev) => prev + 1)}
                className="
                  flex h-full w-9
                  items-center justify-center
                  bg-gray-50
                  transition-colors hover:bg-gray-100
                  disabled:cursor-not-allowed
                "
              >
                <Plus size={16} />
              </button>

            </div>

            {/* Add To Cart */}
            <button
              type="button"
              disabled={!product.is_available || !onAddToCart}
              onClick={() => onAddToCart?.(product, quantity)}
              className="
                h-11 rounded-lg
                bg-[#14568F] px-5
                text-sm font-bold text-white
                transition-colors hover:bg-[#104674]
                disabled:cursor-not-allowed
              "
            >
              افزودن به سبد خرید
            </button>
          </div>

          {/* Product Specifications */}
          <div className="mt-2 divide-y divide-gray-200 border-t border-gray-200 text-sm text-gray-600">

            <div className="py-3">
              شناسه محصول: {product.id}
            </div>

            <div className="py-3">
              دسته‌بندی:{" "}
              {product.categories
                .map((category) => category.title)
                .join("، ")}
            </div>

            {brand && (
              <div className="py-3">
                برند: {brand}
              </div>
            )}

          </div>
        </div>
      </div>
    </dialog>
  );
}