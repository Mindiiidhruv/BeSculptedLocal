"use client";

import Link from "next/link";
import Image from "next/image";
import Footer from "@/app/common/footer";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { signupUser } from "@/services/authApi";
import { setCookie } from "cookies-next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "@/utils/validationSchema";
import { CONSTANT } from "@/utils/constants";

export default function SignUp() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
  });

  const onSubmit = async (form) => {
    try {
      const res = await signupUser(form);
      const token = res?.token;
      if (token) {
        setCookie("token", token);
        router.push(CONSTANT.WELCOME_ROUTE);
      }
      toast.success("Account created successfully 🎉", { duration: 2500 });
    } catch (err) {
      // handled by interceptor
    }
  };

  return (
    <div
      className="min-h-dvh flex flex-col bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.png')" }}
    >
      {/* Main Content */}
      <div className="flex flex-col items-center justify-center flex-1 px-4 py-8 sm:px-6">

        {/* Card */}
        <div className="bg-white w-full max-w-sm sm:max-w-md lg:max-w-lg rounded-2xl shadow-[0_10px_40px_rgba(51,34,42,0.12)] p-6 sm:p-8 lg:p-10">

          {/* Logo */}
          <div className="flex justify-center mb-4">
            <Image
              src="/Logo.png"
              alt="logo"
              width={120}
              height={40}
              className="h-10 w-auto"
            />
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-semibold italic leading-tight text-center text-[#33222A]">
            Create your account
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#785464] text-center mt-2 mb-6">
            Begin your journey to a sculpted life.
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>

            {/* Name Row — stacks on very small screens */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs font-medium text-[#785464]">
                  {CONSTANT.FIRST_NAME}
                </label>
                <input
                  type="text"
                  {...register("firstName")}
                  placeholder="Evelyn"
                  className="w-full mt-1 px-2 py-2 border-b border-[#D0C3C7] outline-none text-gray-700 placeholder-gray-400 focus:border-[#33222A] transition-colors"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-[#785464]">
                  {CONSTANT.LAST_NAME}
                </label>
                <input
                  type="text"
                  {...register("lastName")}
                  placeholder="Woods"
                  className="w-full mt-1 px-2 py-2 border-b border-[#D0C3C7] outline-none text-gray-700 placeholder-gray-400 focus:border-[#33222A] transition-colors"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="text-xs font-medium text-[#785464]">
                {CONSTANT.EMAIL_ADDRESS}
              </label>
              <input
                type="email"
                {...register("email")}
                placeholder="hello@example.com"
                className="w-full mt-1 px-2 py-2 border-b border-[#D0C3C7] outline-none text-gray-700 placeholder-gray-400 focus:border-[#33222A] transition-colors"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="text-xs font-medium text-[#785464]">
                {CONSTANT.PASSWORD}
              </label>
              <input
                type="password"
                {...register("password")}
                placeholder="••••••••"
                className="w-full mt-1 px-2 py-2 border-b border-[#D0C3C7] outline-none text-gray-700 placeholder-gray-400 focus:border-[#33222A] transition-colors"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="mb-6">
              <label className="text-xs font-medium text-[#785464]">
                {CONSTANT.CONFIRM_PASSWORD}
              </label>
              <input
                type="password"
                {...register("confirmPassword")}
                placeholder="••••••••"
                className="w-full mt-1 px-2 py-2 border-b border-[#D0C3C7] outline-none text-gray-700 placeholder-gray-400 focus:border-[#33222A] transition-colors"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              className="w-full bg-[#33222A] text-white py-3.5 rounded-lg text-sm sm:text-base font-semibold shadow-md hover:opacity-90 active:scale-99 transition disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? "Creating..." : CONSTANT.Sign_Up}
            </button>
          </form>

          {/* Login Link */}
          <p className="text-sm text-center text-[#785464] mt-5">
            Already have an account?{" "}
            <Link href={CONSTANT.Sign_IN_ROUTE} className="text-[#33222A] hover:underline">
              Back to Login
            </Link>
          </p>
        </div>

        {/* Quote */}
        <p className="text-center text-sm text-[#33222A]/75 italic mt-5 max-w-sm px-4 leading-relaxed mb-6">
          {`"The soul always knows what to do to heal itself. The challenge is to silence the mind."`}
        </p>
      </div>

      <Footer />
    </div>
  );
}