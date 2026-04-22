export default function ProgressBar({ step, total }) {
  return (
    <div className="mb-6 sm:mb-8">
      <p className="text-xs sm:text-sm text-[#785464] mb-2 font-bold leading-4">
        STEP {step} OF {total}
      </p>

      <div className="w-full h-[2px] bg-[#D0C3C74D]">
        <div
          className="h-full bg-[#33222A] transition-all duration-300"
          style={{ width: `${(step / total) * 100}%` }}
        />
      </div>
    </div>
  );
}