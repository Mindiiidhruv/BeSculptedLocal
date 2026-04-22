import { useRouter } from "next/navigation";

export default function NavigationButtons({ onNext, onBack, isLast, isFirst }) {
  const router = useRouter();

  const handleBack = () => {
    if (isFirst) {
      router.push("/welcome");
    } else {
      onBack();
    }
  };

  return (
    <div className="flex justify-between items-center mt-8 sm:mt-10">
      <button
        onClick={handleBack}
        className="text-[#4D4448CC] text-sm sm:text-base cursor-pointer active:opacity-60 transition-opacity"
      >
        ← Back
      </button>

      <button
        onClick={onNext}
        className="bg-[#4A3740] px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base text-white cursor-pointer active:scale-95 transition-transform"
      >
        {isLast ? "See My Plan" : "Continue"}
      </button>
    </div>
  );
}