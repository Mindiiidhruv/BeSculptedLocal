import Image from "next/image";

export default function RoomsSection({ rooms }) {
  return (
    <section className="px-4 sm:px-10 md:px-50 py-10 md:py-16">
      <div className="flex justify-between items-center mb-7 md:mb-10">
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl leading-tight md:leading-10 font-[450] text-[#383833] pb-2 md:pb-3">
            The House
          </h2>
          <p className="text-[#65655E] text-[14px] sm:text-[16px] md:text-[18px] leading-6 max-w-xs sm:max-w-sm md:max-w-none">
            The core pillars of your sanctuary. Enter whichever room calls to
            you.
          </p>
        </div>

        <button className="text-[#A3657C] text-xs sm:text-sm leading-4 ml-4 whitespace-nowrap">
          SEE ALL ROOMS →
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-8 items-start">
        {rooms.map((room, i) => (
          <div key={i} className={`group ${i === 1 ? "md:mt-10" : ""}`}>
            <Image
              src={room.image}
              alt=""
              width={400}
              height={400}
              className="w-full rounded-2xl transition group-hover:scale-105"
            />

            <h3 className="mt-3 md:mt-4 text-xl sm:text-2xl md:text-3xl leading-tight md:leading-8 font-[450] text-[#383833]">
              {room.title}
            </h3>

            <p className="text-[#65655E] font-normal text-[14px] md:text-[16px] leading-5 pt-2 md:pt-3">
              {room.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}