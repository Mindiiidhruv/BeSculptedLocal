import { livingRoomData } from "../data/livingRoom";

import HeroSection from "../components/living/HeroSection";
import CommunityPosts from "../components/living/CommunityPosts";
import ExploreTopics from "../components/living/ExploreTopics";
import CoachingSpace from "../components/living/CoachingSpace";
import FooterCTA from "../components/living/FooterCTA";

export default function Page() {
  return (
    <div className="bg-[#F7F3F2]">
      <HeroSection data={livingRoomData.hero} />
      <CommunityPosts posts={livingRoomData.posts} />
      <ExploreTopics topics={livingRoomData.topics} />
      <CoachingSpace data={livingRoomData.coaching} />
      <FooterCTA text={livingRoomData.footerText} />
    </div>
  );
}