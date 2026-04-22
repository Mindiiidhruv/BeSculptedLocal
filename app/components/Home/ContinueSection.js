import Image from "next/image";

export default function ContinueSection({ session, insight }) {
  return (
    <section className="px-4 sm:px-6 md:px-10 py-10 md:py-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-[450] leading-9 mb-6 md:mb-8 text-[#383833] ml-1 md:ml-4">
          Continue where you left off
        </h2>

        <div className="flex flex-col md:grid md:grid-cols-3 gap-4 md:gap-5 items-start">
          {/* Left Card — desktop layout untouched */}
          <div className="md:col-span-2 relative rounded-2xl overflow-hidden md:-ml-30">
            <Image
              src={session.image}
              alt=""
              width={400}
              height={300}
              className="w-full h-56 sm:h-72 md:h-150 object-cover md:object-contain rounded-2xl"
            />
          </div>

          {/* Right Card */}
          <div className="bg-[#EDE6E6] p-5 sm:p-6 rounded-2xl w-full">
            <h3 className="font-semibold mb-3 text-[#604D35]">Quick Insight</h3>

            <p className="text-sm leading-6 text-[#604D35]">{insight.text}</p>

            <div className="mt-6 text-[10px] leading-3.75">
              <p className="text-xs text-[#604D35] mb-3">UPCOMING REFLECTION</p>

              <div className="flex items-center">
                <Image
                  src="/Overlay.png"
                  alt="Overlay"
                  width={44}
                  height={44}
                  className="w-11 h-11 flex-shrink-0"
                />

                <div className="ml-3 pt-1">
                  <p className="font-[450] text-[14px] leading-5 text-[#604D35]">
                    Mindful Mid-Day
                  </p>
                  <p className="text-xs leading-4 text-[#604D35B2]">
                    12:30 PM Today
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}