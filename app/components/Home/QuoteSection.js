export default function QuoteSection() {
  return (
    <section className="px-4 sm:px-10 md:px-50 py-10 md:py-16">
      <div className="bg-[#E6D0D7] rounded-2xl py-10 sm:py-12 md:py-16 px-5 sm:px-8 md:px-6 text-center">
        <p className="text-2xl sm:text-3xl md:text-4xl leading-snug sm:leading-10 md:leading-12 text-[#3D323A] max-w-3xl mx-auto font-normal">
          Your place is always here. You can always come back.
          {"There's no right or wrong way to be here."}
        </p>

        <div className="w-20 h-[1px] bg-[#aeadad] mt-5 mb-4 mx-auto"></div>

        <p className="text-[12px] sm:text-[13px] md:text-[14px] leading-5 mt-6 md:mt-8 text-[#65655E] tracking-widest">
          THE BREATHABLE SANCTUARY
        </p>
      </div>
    </section>
  );
}