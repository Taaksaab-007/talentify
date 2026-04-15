"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function TestimonialSlider() {

  const testimonials = [
    {
      name: "Tim Chen",
      role: "Senior Software Engineer",
      text: "They helped me land my dream developer job in just a few weeks.",
      rating: "9/10",
      img: "https://i.pravatar.cc/100?img=1",
    },
    {
      name: "Sarah Maplas",
      role: "Lead UX Designer",
      text: "Thanks to Talentify, I found a perfect remote tech role.",
      rating: "8/10",
      img: "https://i.pravatar.cc/100?img=5",
    },
    {
      name: "Eniola Bakare",
      role: "Full Stack Developer",
      text: "From start to finish, recruitment was super simple.",
      rating: "10/10",
      img: "https://i.pravatar.cc/100?img=3",
    },
    {
      name: "John Lee",
      role: "Backend Developer",
      text: "Amazing experience and great communication.",
      rating: "9/10",
      img: "https://i.pravatar.cc/100?img=8",
    },
  ];

  return (
    <div className="py-16 px-6">

      {/* 📱 MOBILE → Vertical Boxes */}
      <div className="flex flex-col gap-6 md:hidden">
        {testimonials.map((item, index) => (
          <div key={index}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 text-white flex flex-col items-center text-center justify-between h-[280px]"
          >
            <div className="flex flex-col items-center gap-3">
              <img
                src={item.img}
                className="w-14 h-14 rounded-full border-2 border-white/30"
              />
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm opacity-80">{item.role}</p>
              </div>
            </div>

            <p className="opacity-90 text-sm">{item.text}</p>

            <h2 className="text-3xl font-bold">{item.rating}</h2>
          </div>
        ))}
      </div>

      {/* 💻 DESKTOP → SWIPER */}
      <div className="hidden md:block">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={3}
          loop={true}
          speed={1200}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          allowTouchMove={false}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="h-[280px] bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 text-white flex flex-col items-center text-center justify-between">
                
                <div className="flex flex-col items-center gap-3">
                  <img
                    src={item.img}
                    className="w-14 h-14 rounded-full border-2 border-white/30"
                  />
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm opacity-80">{item.role}</p>
                  </div>
                </div>

                <p className="opacity-90 text-sm">{item.text}</p>

                <h2 className="text-3xl font-bold">{item.rating}</h2>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </div>
  );
}