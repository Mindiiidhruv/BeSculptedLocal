"use client";

import { useState, useEffect } from "react";
import { getApi } from "@/services/apiClient";
import { API_ENDPOINTS } from "@/services/apiEndpoints";
import { steps as STATIC_STEPS } from "@/app/data/steps";

import OptionCard from "./OptionCard";
import ProgressBar from "./ProgressBar";
import NavigationButtons from "./NavigationButtons";
import SliderStep from "./SliderStep";
import Footer from "@/app/common/footer";
import Header from "./Header";
import toast from "react-hot-toast";

const QUESTION_KEYS = [
  "main_goal",
  "biggest_struggle",
  "fitness_level",
  "strength_training",
  "training_days_per_week",
  "amount_of_time_you_can_commit_to_training_daily",
  "equipment_do_you_have_access_to",
  "age_range",
  "currently_using_weight_loss_medications",
  "injuries",
  "nutrition_help",
  "food_preferences",
  "biggest_food_challenges",
  "success_look_like_for_you_in_the_next_12_weeks",
];

const MULTI_SELECT_KEYS = [
  "injuries",
  "equipment_do_you_have_access_to",
];

export default function OnboardingPage() {
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [sliderValue, setSliderValue] = useState(5);

  useEffect(() => {
    async function fetchAllSteps() {
      try {
        const results = await Promise.all(
          QUESTION_KEYS.map((key) =>
            getApi(API_ENDPOINTS.ONBOARDING.GET_META(key))
          )
        );

        const formatted = results.map((res, index) => {
          const data = res[0];
          const staticStep = STATIC_STEPS[index]; // ✅ get title/subtitle by index

          return {
            id: data.questionKey,
            title: staticStep.title,       // ✅ from static file
            subtitle: staticStep.subtitle, // ✅ from static file
            type: MULTI_SELECT_KEYS.includes(data.questionKey) ? "multiple" : "single",
            options: data.options
              .sort((a, b) => a.order - b.order)
              .map((opt) => ({ label: opt.label, value: opt.value,  icon: opt.icon, })),
          };
        });

        // ✅ add slider step from static (no API needed for slider)
        const sliderStep = STATIC_STEPS[STATIC_STEPS.length - 1];
        setSteps([
          ...formatted,
          {
            id: "commitment",
            title: sliderStep.title,
            subtitle: sliderStep.subtitle,
            type: "slider",
          },
        ]);
      } catch (err) {
        // handled by interceptor
      } finally {
        setLoading(false);
      }
    }

    fetchAllSteps();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-[#4D4448CC] text-lg">Loading...</p>
      </div>
    );
  }

  const step = steps[currentStep];

  const isStepValid = () => {
    if (step.type === "slider") return true;
    const value = answers[step.id];
    if (step.type === "multiple") return value && value.length > 0;
    return !!value;
  };

  const handleSelect = (value) => {
    if (step.type === "multiple") {
      setAnswers((prev) => {
        const current = prev[step.id] || [];
        const exists = current.includes(value);
        return {
          ...prev,
          [step.id]: exists
            ? current.filter((v) => v !== value)
            : [...current, value],
        };
      });
    } else {
      setAnswers((prev) => ({ ...prev, [step.id]: value }));
    }
  };

  const handleNext = () => {
    if (!isStepValid()) {
      toast.error("Please select an option to continue");
      return;
    }
    if (currentStep === steps.length - 1) {
      handleSubmit();
      return;
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (currentStep === 0) return;
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    try {
      const payload = { ...answers, commitment: sliderValue };
      await fetch("/api/plan", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch (err) {
      // handled by interceptor
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* HEADER */}
      <Header />

      {/* MAIN CONTENT */}
      <div className="flex-1 flex justify-center px-6 py-10">
        <div className="max-w-xl w-full">

          <ProgressBar step={currentStep + 1} total={steps.length} />

          <h1 className="text-5xl font-[450] text-[#33222A]">{step.title}</h1>
          <p className="text-[#4D4448CC] font-normal text-[18px] leading-7 mt-3">{step.subtitle}</p>

          {step.type !== "slider" && (
            <div className="mt-6 space-y-4">
              {step.options.map((opt, i) => {
                const selected =
                  step.type === "multiple"
                    ? answers[step.id]?.includes(opt.value)
                    : answers[step.id] === opt.value;

                return (
                  <OptionCard
                    key={i}
                    label={opt.label}
                    icon={opt.icon}
                    selected={selected}
                    onClick={() => handleSelect(opt.value)}
                    type={step.type}
                    isRadio={step.id === "fitness_level"}
                    variant={step.id === "fitness_level" ? "light" : "dark"} // ✅
                  />
                );
              })}
            </div>
          )}

          {step.type === "slider" && (
            <SliderStep value={sliderValue} setValue={setSliderValue} />
          )}

          <NavigationButtons
            onNext={handleNext}
            onBack={handleBack}
            isLast={currentStep === steps.length - 1}
            isFirst={currentStep === 0}
          />
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}