import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import AboutMe from "@/components/aboutMe";
import Hero from "@/components/hero";
import WhyMe from "@/components/whyMe";
import HowItWorks from "@/components/howItWorks";
import WhoItsFor from "@/components/whoItsFor";
import MeetYourCoach from "@/components/meetYourCoach";
import Contact from "@/components/contact";
import Transformations from "@/components/transformations";
import Faq from "@/components/faq";
import StickyApply from "@/components/stickyApply";
import { routing } from "@/i18n/routing";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Lets the page be generated as static HTML
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <AboutMe />
      <WhyMe />
      <HowItWorks />
      <WhoItsFor />
      <Transformations />
      <MeetYourCoach />
      <Faq />
      <Contact />
      <StickyApply />
    </>
  );
}
