"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { deleteCookie } from "cookies-next";

export default function Header() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();

  // 🔒 Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // 🚀 Logout function
  const handleLogout = () => {
     // remove token
      deleteCookie("token"); 
    router.push("/"); // redirect to home
  };

  return (
    <div className="w-full flex items-center justify-between px-6 py-4 bg-white ">
      
      {/* Logo (LEFT) */}
      <Image
        src="/Logo.png"
        alt="logo"
        width={120}
        height={40}
        className="h-8 w-auto"
      />

      {/* Profile (RIGHT) */}
      <div className="relative" ref={dropdownRef}>
        
        {/* Profile Button */}
        <div
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 cursor-pointer"
        >
             {/* Simple circle avatar */}
       
            <Image src="/profileicon.png" alt="profile" width={20} height={20}/>
          
          <span className="text-[#626262] text-[14px] font-medium cursor-pointer">Profile</span>

         
        </div>

        {/* Dropdown */}
        {open && (
          <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md  z-50">
            <button
              
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 hover:bg-gray-100 text-[#626262] cursor-pointer"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}