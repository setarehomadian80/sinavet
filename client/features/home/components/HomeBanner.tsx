"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import { banners } from "../constants/banners";
import "swiper/css";
import "swiper/css/pagination";

export default function HomeBanner() {
  return (
    <section className="w-full px-3 sm:px-5 mt-5 lg:mt-10">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop
        speed={600}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        className="overflow-hidden rounded-2xl"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={banner.id}>
            <div className="relative aspect-16/6 w-full overflow-hidden sm:aspect-16/6 lg:aspect-16/6 2xl:aspect-16/4.5 object-cover">
              <picture>
                <source
                  media="(max-width: 639px)"
                  srcSet={banner.images.tablet}
                />
                {/* Tablet */}
                <source
                  media="(min-width: 640px) and (max-width: 1023px)"
                  srcSet={banner.images.tablet}
                />
                {/* Desktop */}
                <Image
                  src={banner.images.desktop}
                  alt={banner.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </picture>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
