// components/Onboarding/StepRenderer.jsx

import OptionCard from "./OptionCard";

export default function StepRenderer({ step, value, onChange }) {
  return (
    <div className="mt-8 sm:mt-10">
      <h1 className="text-2xl sm:text-3xl font-semibold text-[#33222A]">
        {step.title}
      </h1>

      {/* SINGLE SELECT */}
      {step.type === "single" && (
        <div className="mt-5 sm:mt-6 space-y-3 sm:space-y-4">
          {step.options.map((opt) => (
            <OptionCard
              key={opt.id}
              label={opt.label}
              selected={value === opt.id}
              onClick={() => onChange(opt.id)}
            />
          ))}
        </div>
      )}

      {/* MULTI SELECT */}
      {step.type === "multi" && (
        <div className="mt-5 sm:mt-6 space-y-3 sm:space-y-4">
          {step.options.map((opt) => {
            const isSelected = value?.includes(opt.id);

            return (
              <OptionCard
                key={opt.id}
                label={opt.label}
                selected={isSelected}
                onClick={() => {
                  let newValue = value || [];

                  if (isSelected) {
                    newValue = newValue.filter((v) => v !== opt.id);
                  } else {
                    newValue = [...newValue, opt.id];
                  }

                  onChange(newValue);
                }}
              />
            );
          })}
        </div>
      )}

      {/* SLIDER */}
      {step.type === "slider" && (
        <div className="mt-8 sm:mt-10">
          <input
            type="range"
            min={step.min}
            max={step.max}
            value={value || 5}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full accent-[#4A3740] h-2 cursor-pointer"
          />

          <p className="text-center mt-3 sm:mt-4 text-base sm:text-lg text-[#33222A]">
            {value || 5}
          </p>
        </div>
      )}
    </div>
  );
}