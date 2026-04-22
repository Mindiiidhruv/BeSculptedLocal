"use client";

import Image from "next/image";
import Footer from "@/app/common/footer";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { loginUser } from "@/services/authApi";
import { setCookie } from "cookies-next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/utils/validationSchema";
import { CONSTANT } from "@/utils/constants";

export default function Login() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const onSubmit = async (form) => {
    try {
      const res = await loginUser(form);
      if (res?.token) {
        setCookie("token", res.token);
      }
      toast.success("Login success", { duration: 2500 });
      setTimeout(() => {
        router.push(CONSTANT.WELCOME_ROUTE);
      }, 1000);
    } catch (err) {
      // handled by interceptor
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[url('/bg.png')] bg-cover bg-center">

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 sm:px-6">

        <div className="bg-white w-full max-w-sm sm:max-w-md rounded-2xl shadow-[0_10px_40px_rgba(51,34,42,0.12)] p-6 sm:p-8 text-center">

          {/* Logo */}
          <div className="flex justify-center mb-4">
            <Image
              width={120}
              height={40}
              src="/Logo.png"
              alt="logo"
              className="h-10 w-auto"
            />
          </div>

          {/* Tagline */}
          <p className="text-sm text-[#785464] mb-6">Refine your strength.</p>

          <form onSubmit={handleSubmit(onSubmit)}>

            {/* Email */}
            <div className="text-left mb-4">
              <label className="text-xs font-medium text-[#785464]">
                {CONSTANT.EMAIL_ADDRESS}
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                {...register("email")}
                className="w-full mt-1 px-3 py-2.5 border border-[#6B7280] rounded-md focus:outline-none focus:ring-2 focus:ring-[#33222A]/10 focus:border-[#33222A] text-gray-700 text-sm transition-colors"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="text-left mb-6">
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-medium text-[#785464]">
                  {CONSTANT.PASSWORD}
                </label>
                <Link href={CONSTANT.FORGOT_PASSWORD_ROUTE}>
                  <span className="text-xs text-[#785464]/60 hover:underline cursor-pointer">
                    {CONSTANT.FORGOT_PASSWORD}
                  </span>
                </Link>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                {...register("password")}
                className="w-full px-3 py-2.5 border border-[#6B7280] rounded-md focus:outline-none focus:ring-2 focus:ring-[#33222A]/10 focus:border-[#33222A] text-gray-700 text-sm transition-colors"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              className="w-full bg-[#3b1f24] text-white py-3 rounded-md text-sm sm:text-base font-semibold hover:opacity-90 active:scale-99 transition disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-5 border-t border-[#f0eaec]" />

          {/* Signup */}
          <p className="text-sm text-[#785464]/70">New to Be Sculpted?</p>
          <Link href={CONSTANT.SIGN_UP_ROUTE}>
            <span className="inline-block mt-3 text-base sm:text-lg text-[#33222A] font-medium hover:underline cursor-pointer">
              {CONSTANT.CREATE_ACCOUNT}
            </span>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}