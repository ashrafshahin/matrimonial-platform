
import HomeHero from "@/components/HomeHero";
import HomeSearchFilter from "@/components/HomeSearchFilter";
import LegacySection from "@/components/LegacySection";
import PricingSection from "@/components/PricingSection";
import VideoIntro from "@/components/VideoIntro";
import ReviewsMarquee from "@/components/ReviewsMarquee";

export default function Home() {
  return (
    <div className="overflow-hidden flex flex-col gap-0">
      <HomeHero />
      
      <section className="relative z-30 -mt-20 md:-mt-32 px-4 mb-20">
        <div className="max-w-7xl mx-auto">
          <HomeSearchFilter />
        </div>
      </section>

      <LegacySection />
      <VideoIntro />
      <ReviewsMarquee />
      <PricingSection />
    </div>
  );
}
