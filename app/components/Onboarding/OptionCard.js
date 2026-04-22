// import Image from "next/image";

// export default function OptionCard({ label, icon, selected, onClick, type }) {
//   return (
//     <div
//       onClick={onClick}
//       className={`flex justify-between items-center px-4 py-3 rounded-lg border cursor-pointer transition active:scale-95
//         ${
//           selected
//             ? "bg-[#4A3740] text-white border-[#4A3740]"
//             : "text-[#33222A] border-[#D0C3C7]"
//         }`}
//     >
//       {/* LEFT */}
//       <div className="flex items-center gap-2">
        
//         {/* Checkbox (smaller) */}
//         {type === "multiple" && (
//           <div
//             className={`w-4 h-4 rounded border flex items-center justify-center
//               ${
//                 selected
//                   ? "bg-white border-white"
//                   : "border-[#D0C3C7]"
//               }`}
//           >
//            {selected && (
//   <svg
//     className="w-3 h-3 text-[#4A3740]"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth={3}
//     viewBox="0 0 24 24"
//   >
//     <path
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       d="M5 13l4 4L19 7"
//     />
//   </svg>
// )}
//           </div>
//         )}

//         {/* Text (smaller) */}
//         <span className="text-sm font-medium leading-5">
//           {label}
//         </span>
//       </div>

//       {/* Tick for single */}
//       {type !== "multiple" && selected && (
//         <Image
//           src="/selectedicon.png"
//           alt="selected"
//           width={16}
//           height={16}
//         />
//       )}
//     </div>
//   );
// }


import Image from "next/image";

export default function OptionCard({ label, icon, selected, onClick, type, isRadio, variant = "dark" }) {
  return (
   <div
  onClick={onClick}
  className={`flex justify-between items-center px-4 py-3 rounded-lg border cursor-pointer transition active:scale-95
    ${
      variant === "light"
        ? selected
          ? "bg-white border-[#4A3740] text-[#33222A]"
          : "bg-[#F6F3F4] border-transparent text-[#33222A]"
        : selected
        ? "bg-[#4A3740] text-white border-[#4A3740]"
        : "bg-[#F6F3F4] text-[#33222A] border-transparent"
    }`}
>
  
      {/* LEFT */}
<div className="flex items-center gap-2">

  {/* Checkbox */}
  {type === "multiple" && (
    <div
      className={`w-4 h-4 rounded border flex items-center justify-center
        ${selected ? "bg-white border-white" : "border-[#D0C3C7]"}`}
    >
      {selected && (
        <svg
          className="w-3 h-3 text-[#4A3740]"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      )}
    </div>
  )}

  {/* ICON (only if exists) */}
{icon && (
  <div
    className={`w-10 h-10 flex items-center justify-center rounded-lg mr-2
      ${selected ? "bg-[#FFFFFF]" : "bg-[#F2EDED]"}`}
  >
    <Image
      src={`/icons/${icon}`}
      alt={label}
      width={18}
      height={18}
    />
  </div>
)}

  {/* Text */}
  <span className="text-sm font-medium leading-5">
    {label}
  </span>
</div>

   {/* Right Side UI */}
{type !== "multiple" && (
  isRadio ? (
    // 🔘 Radio only for step 3
  <div
  className={`w-5 h-5 rounded-full flex items-center justify-center border
    ${
      selected
        ? "bg-white border-[#4A3740]"     // selected
        : "bg-white border-[#C4B5BA]"     // FIXED (visible)
    }`}
>
  {selected && (
    <div className="w-2.5 h-2.5 rounded-full bg-[#4A3740]" />
  )}
</div>
  ) : (
    // ✅ Default tick for other single steps
    selected && (
      <Image
        src="/selectedicon.png"
        alt="selected"
        width={16}
        height={16}
      />
    )
  )
)}
    </div>
  );
}