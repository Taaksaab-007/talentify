"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function StepsSlider() {

  const steps = [
    {
      step: "STEP 01",
      title: "Create Profile.",
      text: "Build your professional profile to showcase your skills.",
    },
    {
      step: "STEP 02",
      title: "Apply for role.",
      text: "Submit applications to companies hiring remotely.",
    },
    {
      step: "STEP 03",
      title: "Meet Talentify.",
      text: "Chat with our team to match best opportunities.",
    },
  ];

  return (
    <div className="w-full px-6 md:px-10 py-20 bg-black text-white">

      {/* 📱 MOBILE → Vertical Boxes */}
      <div className="flex flex-col gap-6 md:hidden">
        {steps.map((item, index) => (
          <div
            key={index}
            className="border border-gray-800 bg-[#0a0a0a] rounded-3xl p-8"
          >
            <p className="text-blue-500 mb-3">{item.step}</p>
            <h2 className="text-2xl font-semibold mb-3">
              {item.title}
            </h2>
            <p className="text-gray-400 text-sm">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      {/* 💻 DESKTOP → SWIPER */}
      <div className="hidden md:block">
        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={2}
          loop={true}
          navigation={{
            nextEl: ".next-btn",
            prevEl: ".prev-btn",
          }}
        >
          {steps.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="border border-gray-800 bg-[#0a0a0a] rounded-3xl p-10">
                <p className="text-blue-500 mb-3">{item.step}</p>
                <h2 className="text-4xl font-semibold mb-4">
                  {item.title}
                </h2>
                <p className="text-gray-400">
                  {item.text}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <div className="flex gap-4 justify-end mt-10">
          <button className="prev-btn w-12 h-12 bg-blue-600 rounded-full">
            ←
          </button>
          <button className="next-btn w-12 h-12 bg-blue-600 rounded-full">
            →
          </button>
        </div>
      </div>

    </div>
  );
}