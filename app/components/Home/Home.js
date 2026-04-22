import Navbar from "../Navbar";
import Footer from "../Footer";

import Hero from "./Hero";
import ContinueSection from "./ContinueSection";
import RoomsSection from "./RoomsSection";
import OptionalSpaces from "./OptionalSpaces";
import QuoteSection from "./QuoteSection";

export default function LandingPage() {

  const session = {
    title: "The Morning Breathwork Ritual",
    image: "/yoga.png"
  };

  const insight = {
    text: "You've completed 4 sessions this week. Your heart rate variability is trending towards a calmer state."
  };

  const rooms = [
    { title: "The Workout Room", desc: "Movement as medicine. Strength through stillness.", image: "/room1.png" },
    { title: "The Kitchen", desc: "Nourishing the soul, one ingredient at a time.", image: "/room2.png" },
    { title: "The Living Room", desc: "Shared energy and mindful connections.", image: "/room3.png" }
  ];

  const spaces = [
    { title: "The Supply Closet", desc: "Digital tools and curated physical resources for your practice.", image:"/supply.png" },
    { title: "The Medicine Drawer", desc: "Private health insights and personalized wellness data.", image:"/medicine.png" }
  ];

  return (
    <div className="bg-white min-h-screen flex flex-col">
      
      <Navbar />

      <Hero />

      <ContinueSection session={session} insight={insight} />

      <RoomsSection rooms={rooms} />

      <OptionalSpaces spaces={spaces} />

      <QuoteSection />

      <Footer />
    </div>
  );
}