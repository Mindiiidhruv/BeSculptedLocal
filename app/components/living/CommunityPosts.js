import Image from "next/image";
import PostCard from "./PostCard";
export default function CommunityPosts({ posts }) {
  return (
    <section className="px-6 md:px-12 py-8">
      <h3 className="text-[36px] mb-1 text-[#383833]">Community Posts</h3>

      <div className="flex justify-between">
        <p className="text-[#65655E] text-[16px] leading-6 font-normal">
          Real stories from the heart of our sanctuary.{" "}
        </p>
        <button className="text-[#5E6943] text-sm leading-4 flex pr-4 items-center">VIEW ALL
          <Image src="/communityForward.svg" alt="forward arrow" width={10} height={10} />
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {posts.map((post) => (
         <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
