import Image from "next/image";

export default function PostCard({ post }) {
  return (
    <div className="bg-[#E7D3D7] rounded-2xl p-6">
      
      {/* TOP */}
      <div className="flex justify-between items-start">
        
        {/* USER */}
        <div className="flex items-center gap-3">
          <Image
            src={post.avatar || "/avatar.png"}
            alt="user"
            width={36}
            height={36}
            className="rounded-full"
          />

          <div>
            <p className="text-[14px] font-medium text-[#33222A]">
              {post.name}
            </p>
            <p className="text-[12px] text-[#7C6A70]">
              {post.time}
            </p>
          </div>
        </div>

        {/* BADGE */}
        {post.tag && (
          <span className="text-[10px] bg-[#9B5C6C] text-white px-3 py-1 rounded-full">
            {post.tag}
          </span>
        )}
      </div>

      {/* TITLE */}
      <h3 className="mt-5 text-[20px] leading-7 font-medium text-[#33222A]">
        {post.title}
      </h3>

      {/* DESCRIPTION */}
      <p className="mt-3 text-[14px] leading-6 text-[#6B5C61]">
        {post.description}
      </p>

      {/* FOOTER */}
      <div className="flex items-center gap-6 mt-5 text-[#9B5C6C] text-[13px]">
        
        <div className="flex items-center gap-1">
          💬 <span>{post.comments}</span>
        </div>

        <div className="flex items-center gap-1">
          📈 <span>{post.likes}</span>
        </div>

      </div>
    </div>
  );
}