

export default function ExploreTopics({ topics }) {
  return (
    <section className="text-center py-10">
      <h2 className="mb-6 text-[#383833] text-[36px] leading-10 font-medium">Explore Topics</h2>

      <div className="flex flex-wrap justify-center gap-4">
        {topics.map((t) => (
          <div key={t.id} className="bg-white text-[#383833] text-sm leading-4 font-medium px-6 py-4 rounded-xl w-[120px]">
            {/* <DynamicBootstrapIcon name={t.icon} /> */}
            <p className="text-xs mt-2">{t.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}