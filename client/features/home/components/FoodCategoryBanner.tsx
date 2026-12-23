import Image from "next/image";
import Link from "next/link";

const banners = [
  {
    id: 1,
    title: "غذای سگ",
    image: "/images/homeBanner/des-dog.png",
    href: "/dog/food",
  },
  {
    id: 2,
    title: "غذای گربه",
    image: "/images/homeBanner/des-cat.webp",
    href: "/cat/food",
  },
];

export default function FoodCategoryBanner() {
  return (
    <section
      dir="rtl"
      className="mx-auto w-full max-w-[1800px] px-3
      md:px-5
       py-6 sm:py-8 lg:py-10"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6">
        {banners.map((banner) => (
          <Link
            key={banner.id}
            href={banner.href}
            className="relative block aspect-[2.09/1] overflow-hidden rounded-2xl lg:rounded-3xl"
          >
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              sizes="(max-width: 639px) 100vw, 50vw"
              className="object-cover"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}