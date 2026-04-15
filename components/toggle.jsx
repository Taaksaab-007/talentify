"use client";
import { useState } from "react";

export default function Toggle() {
  const [on, setOn] = useState(false);

  return (
    <div
      onClick={() => setOn(!on)}
      className="w-[70px] h-[34px] bg-gray-800 rounded-full flex items-center p-1 cursor-pointer"
    >
      <div
        className={`w-[26px] h-[26px]  rounded-full transition-all duration-300 ${
          on ? "translate-x-[36px] bg-blue-600" : "bg-white "
        }`}
      ></div>
    </div>
  );
}   