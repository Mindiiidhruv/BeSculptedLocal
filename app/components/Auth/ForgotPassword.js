import Link from "next/link";
import Image from "next/image";
import Footer from "@/app/common/footer";
import { CONSTANT } from "@/utils/constants";

export default function ForgotPassword() {
  return (
    <div
      className="min-h-dvh flex flex-col bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.png')" }}
    >
      {/* Main Content */}
      <div className="flex flex-col items-center justify-center flex-1 px-4 py-8 sm:px-6">

        {/* Logo */}
        <Image
          src="/Logo.png"
          alt="logo"
          width={120}
          height={40}
          className="h-10 w-auto mb-6 sm:mb-8"
        />

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-semibold italic  text-[#33222A] mb-3 text-center">
          {CONSTANT.RECOVER_PASSWORD}
        </h1>

        {/* Subtitle */}
        <p className="text-sm text-[#785464] font-normal text-center leading-relaxed mb-6 sm:mb-8 max-w-xs sm:max-w-sm px-2">
          {"Enter your email address and we'll send you a link to reset your password."}
        </p>

        {/* Card */}
        <div className="bg-white w-full max-w-sm sm:max-w-md rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] p-6 sm:p-8">

          {/* Email */}
          <div className="text-left mb-6">
            <label className="text-xs font-medium text-[#785464]/80">
              {CONSTANT.EMAIL_ADDRESS}
            </label>
            <input
              type="email"
              placeholder="email@example.com"
              className="w-full mt-1 px-3 py-2.5 border border-[#D1D5DB] rounded-md text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#33222A]/10 focus:border-[#33222A] transition-colors text-sm"
            />
          </div>

          {/* Button */}
          <button className="w-full bg-[#33222A] text-white py-3 rounded-sm text-sm sm:text-base font-medium hover:opacity-90 active:scale-99 transition cursor-pointer">
            {CONSTANT.SEND_RESET_LINK}
          </button>

          {/* Back */}
          <div className="mt-5 flex items-center justify-center">
            <Link
              href="/sign-in"
              className="flex items-center gap-2 text-sm text-[#785464] hover:underline"
            >
              <Image
                src="/backarrow.png"
                alt="back arrow"
                width={16}
                height={16}
              />
              {CONSTANT.BACK_TO_LOGIN}
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}