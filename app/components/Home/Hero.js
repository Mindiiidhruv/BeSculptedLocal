import { CONSTANT } from "@/utils/constants";

// components/Home/Hero.jsx
export default function Hero() {
  return (
    <section className="text-center py-14 sm:py-20 md:py-24 px-4">
      <h1 className="text-[28px] sm:text-[38px] md:text-[56px] font-[450] leading-tight sm:leading-snug md:leading-15 text-[#383833]">
        {" Welcome home. You're right"} <br />
        where you need to be.
      </h1>

      <p className="text-[#65655E] mt-4 text-[13px] sm:text-[15px] max-w-xs sm:max-w-none mx-auto">
        Choose what feels right today. No rush, no pressure. Just space to
        breathe.
      </p>

      <button className="mt-8 bg-linear-to-r from-[#3D323A] to-[#5B414C] text-white px-8 py-3 rounded-full text-sm tracking-wide shadow-lg hover:scale-105 transition active:scale-95">
        {CONSTANT.EXPLORE_WORKOUTS}
      </button>
    </section>
  );
}