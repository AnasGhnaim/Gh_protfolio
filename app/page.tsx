import AboutMe from "@/components/aboutMe";
import Hero from "@/components/hero";
import WhyMe from "@/components/whyMe";
import MeetYourCoach from "@/components/meetYourCoach";
import Contact from "@/components/contact";
import Transformations from "@/components/transformations";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutMe />
      <WhyMe />
      <Transformations />
      {/* clients feddback  */}
      <MeetYourCoach />
      <Contact />
    </>
  );
}
