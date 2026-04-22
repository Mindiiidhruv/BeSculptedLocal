"use client";

export default function SliderStep({ value, setValue }) {
  return (
    <div className="mt-10 flex flex-col items-center">

      {/* CARD */}
      <div className="w-full max-w-2xl bg-white rounded-5xl shadow-[0_20px_60px_rgba(0,0,0,0.2)] px-8 py-15">

        {/* SLIDER */}
        <input
          type="range"
          min="1"
          max="10"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="w-full appearance-none bg-transparent"
        />

        {/* TRACK STYLING */}
        <style jsx>{`
          input[type="range"]::-webkit-slider-runnable-track {
            height: 6px;
            border-radius: 999px;
            background: linear-gradient(
              to right,
              #6b4b57 0%,
              #6b4b57 ${(value - 1) * 11.11}%,
              #e5dcdc ${(value - 1) * 11.11}%,
              #e5dcdc 100%
            );
          }

          input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            height: 18px;
            width: 18px;
            border-radius: 50%;
            background: #4a3740;
            margin-top: -6px;
            cursor: pointer;
          }
        `}</style>

        {/* LABEL RIGHT */}
        <div className="flex justify-end text-xs text-[#8B7E83] mt-2">
          FULLY DEVOTED
        </div>

        {/* QUOTE */}
        <p className="text-center text-sm text-[#6D5C63] mt-8 leading-6">
         { `"The first step towards change is the awareness of your own potential.
          Your commitment today is the architect of your strength tomorrow."`}
        </p>
      </div>

     
    </div>
  );
}