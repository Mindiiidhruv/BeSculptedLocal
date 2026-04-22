// components/common/footer.jsx
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-white py-14">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Logo */}
        <Image
          src="/Logo.png"
          alt="BeSculpted Logo"
          width={220}
          height={56}
          className="mb-6 w-55 h-14"
        />

        {/* Links */}
        <div className="flex gap-8 text-[12px] leading-4 font-medium tracking-wide text-[#383833] mb-4">
          <Link href="#">SUPPORT</Link>
          <Link href="#">PRIVACY</Link>
          <Link href="#">TERMS</Link>
        </div>

        {/* Copyright */}
        <p className="text-[12px] text-[#65655E80] font-medium leading-4 tracking-wide">
          © 2024 BE-SCULPTED. YOUR PLACE IS ALWAYS HERE.
        </p>
      </div>
    </footer>
  );
}
