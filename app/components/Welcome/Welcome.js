"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Welcome() {
  const router = useRouter();

  const [data, setData] = useState({
    title: "Welcome to BeSculpted",
    subtitle: "Let's build your personalised plan in under 60 seconds",
    cta: "Build My Plan",
    usersText: "JOINED BY 12K+ SEEKERS",
    image: "/welcome.png",
  });

  useEffect(() => {
    const fetchData = async () => {
      // const res = await fetch("/api/welcome");
      // const json = await res.json();
      // setData(json);
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-dvh bg-[#F5EFEF] flex flex-col items-center justify-center px-4 sm:px-6 text-center">

      {/* LOGO */}
     
<div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 relative -mt-6 sm:-mt-8">
  <Image
    src="/Logo.png"
    alt="Logo"
    fill
    className="object-contain"
  />
</div>

      {/* IMAGE */}
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-xl overflow-hidden mt-2">
        <Image
          src={data.image}
          alt="welcome"
          width={500}
          height={300}
          className="rounded-xl object-cover w-full h-auto"
        />
      </div>

      {/* TITLE */}
      <h2
        className="font-[540] italic text-[#33222A] mt-6 sm:mt-8 leading-tight"
        style={{ fontSize: "clamp(2.25rem, 8vw, 4.5rem)" }}
      >
        {data.title}
      </h2>

      {/* SUBTITLE */}
      <p className="text-[#4D4448] mt-3 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-sm sm:max-w-md">
        {data.subtitle}
      </p>

      {/* BUTTON */}
      <button
        onClick={() => router.push("/onboarding")}
        className="mt-6 sm:mt-8 bg-[#33222A] text-white px-8 py-4 rounded-2xl text-base sm:text-lg font-medium shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer w-full max-w-xs sm:w-auto"
      >
        👉 {data.cta}
      </button>

      {/* USERS */}
      <div className="flex items-center gap-3 my-8 sm:my-10">

        {/* AVATARS */}
        <div className="flex -space-x-3">
          {["/user1.png", "/user2.png", "/user3.png"].map((src, i) => (
            <div key={i} className="w-8 h-8 relative rounded-full border-2 border-white overflow-hidden">
              <Image
                src={src}
                alt={`user${i + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* TEXT */}
        <p className="text-[#7F7478] text-xs sm:text-sm leading-5 font-normal">
          {data.usersText}
        </p>
      </div>
    </div>
  );
}