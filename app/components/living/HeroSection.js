export default function HeroSection({ data }) {
  return (
    <section className="text-center pt-16 pb-10 px-6">

      <div className="bg-[#F2DFD2] inline-block rounded-full leading-4 text-[14px] py-2 px-5 text-[#5C4F46] font-medium">
        {data.badge}
      </div>

      <h1 className="mt-6 text-[75px] leading-[1.05] font-[450] italic text-[#383833] text-center">
  
  {/* Line 1 */}
  <span className="block">
    {data.title.line1}
  </span>

  {/* Line 2 */}
  <span className="block">
    {data.title.line2}
  </span>

</h1>
      <p className="mt-8 text-[#65655E] max-w-150 mx-auto text-xl leading-7">
        {data.subtitle}
      </p>

      <button className="mt-6 bg-[#3B1F24] text-white text-[14px] leading-5 uppercase px-8 py-3 rounded-full">
        {data.cta}
      </button>

      {/* <input
        placeholder={data.searchPlaceholder}
        className="mt-8 w-full max-w-xl mx-auto px-4 py-3 bg-[#EDE7E5] rounded-lg"
      /> */}
    </section>
  );
}