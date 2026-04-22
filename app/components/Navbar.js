"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white px-6 md:px-10 py-4 flex items-center justify-between relative">
      
      {/* Logo */}
      <Image src="/Logo.png" alt="logo" width={140} height={40} />

      {/* Desktop Nav Links */}
      <div className="hidden md:flex items-center gap-10 text-[#5A3A3A] text-[15px]">
        <Link href="/" className="border-b border-[#5A3A3A] pb-1">
          Home
        </Link>
        <Link href="#">Home Gym</Link>
        <Link href="#">Kitchen</Link>
        <Link href="#">Family Room</Link>
        <Link href="/sign-in">Sign In</Link>
        <Link href="/sign-up">Create Account</Link>
      </div>

      {/* Hamburger Button — mobile/tablet only */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-1"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span
          className={`block w-6 h-0.5 bg-[#5A3A3A] transition-all duration-300 ${
            open ? "rotate-45 translate-y-2" : ""
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-[#5A3A3A] transition-all duration-300 ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-[#5A3A3A] transition-all duration-300 ${
            open ? "-rotate-45 -translate-y-2" : ""
          }`}
        />
      </button>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-md px-6 py-5 flex flex-col gap-5 text-[#5A3A3A] text-[15px] z-50">
          <Link
            href="/"
            className="border-b border-[#5A3A3A] pb-1 w-fit"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Link href="#" onClick={() => setOpen(false)}>
            Home Gym
          </Link>
          <Link href="#" onClick={() => setOpen(false)}>
            Kitchen
          </Link>
          <Link href="#" onClick={() => setOpen(false)}>
            Family Room
          </Link>

          <hr className="border-[#E6D0D7]" />

          <Link href="/sign-in" onClick={() => setOpen(false)}>
            Sign In
          </Link>
          <Link href="/sign-up" onClick={() => setOpen(false)}>
            Create Account
          </Link>
        </div>
      )}
    </nav>
  );
}