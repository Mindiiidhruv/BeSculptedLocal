import Image from "next/image";

export default function CoachingSpace({ data }) {
  return (
    <section className="px-6 md:px-12 py-10">
      <div className="bg-[#F5EEF1] rounded-2xl p-8 flex justify-between">

        <div>
          <h2 className="text-[#604D35] text-[42px] leading-12 font-medium">{data.title}</h2>
          <p className="mt-2 text-[#604D35CC] text-[18px] font-normal leading-7 max-w-xl">{data.description}</p>

          <div className="mt-6 flex gap-4">
            <button className="bg-[#A3657C] text-[#F7DBBB] px-8 py-4 rounded-full text-[12px] leading-4 ">{data.primaryBtn}</button>
            <button className="text-[#604D35] border border-[#604D3533] px-8 py-4 rounded-full">{data.secondaryBtn}</button>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl">
          <Image src={data.coach.image} width={140} height={140} alt="" />
          <p>{data.coach.name}</p>
          <p>{data.coach.role}</p>
        </div>

      </div>
    </section>
  );
}