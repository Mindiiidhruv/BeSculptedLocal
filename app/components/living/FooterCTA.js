export default function FooterCTA({ text }) {
  return (
    <div className="px-6 md:px-12 pb-16">
      <div className="bg-[#F5EEF1] text-center py-6 rounded-2xl">
        {text.title}
      </div>
    </div>
  );
}