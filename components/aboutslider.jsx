"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/free-mode";

const logos = [
  "/logoiposom.png",
  "/logoiposom.png",
  "/logoiposom.png",
  "/logoiposom.png",
  "/logoiposom.png",
  "/logoiposom.png",
  "/logoiposom.png",
];

export default function LogoSlider() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // ✅ Prevent SSR mismatch
  if (!mounted) return null;

  return (
    <div className="py-30">
      <h2 className="text-center text-white tracking-widest mb-8">
        TRUSTED BY GLOBAL COMPANIES
      </h2>

      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView={5}
        spaceBetween={40}
        loop={true}
        speed={800}
        freeMode={{
    enabled: true,
    momentum: false,
  }}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        }}
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
        className="px-10"
      >
        {logos.map((logo, index) => (
          <SwiperSlide key={index}>
            <div className="flex justify-center items-center">
              <Image
                src={logo}
                alt="logo"
                width={150}
                height={80}
                className="opacity-80 hover:opacity-100 transition"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}