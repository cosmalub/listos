import { HolidayHeader } from "@/components/newyear/HolidayHeader";
import { HolidayHero } from "@/components/newyear/HolidayHero";
import { HolidayVideoCasesSection } from "@/components/newyear/HolidayVideoCasesSection";
import { HolidayFormatsSection } from "@/components/newyear/HolidayFormatsSection";
import { HolidayAudienceAndStepsSection } from "@/components/newyear/HolidayAudienceAndStepsSection";
import {
  HolidayReviewsAndGuarantee,
  HolidayFaqSection,
  HolidayMobileStickyBar,
} from "@/components/newyear/HolidayReviewsFaqAndStickyBar";
import { FooterExperiment } from "@/components/sections/footer-experiment";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#FCF9F4] text-[#142921] pb-20 md:pb-0 font-holiday-sans">
      <HolidayHeader />

      <main>
        {/* 1. First screen: Holiday Hero + Sound Postcard Photo + 1-tap Audio Demo + CTA */}
        <HolidayHero />

        {/* 2. Native Reels 9:16 Swipeable Video Cases (easily editable in src/data/holidayVideoCases.ts) */}
        <HolidayVideoCasesSection />

        {/* 3. Two Physical Formats: Sound Button Card (899 грн) & QR Card (249 грн) + Quick Comparison */}
        <HolidayFormatsSection />

        {/* 4. Holiday Gifting Scenarios (Mom, Partner, Secret Santa, Distance) + 3-Minute Process */}
        <HolidayAudienceAndStepsSection />

        {/* 5. Real Reviews Carousel + 100% Money-Back Emotion Guarantee */}
        <HolidayReviewsAndGuarantee />

        {/* 6. December Delivery & Product FAQ + Final CTA */}
        <HolidayFaqSection />
      </main>

      <FooterExperiment />

      {/* Mobile-only fixed bottom thumb-zone conversion bar */}
      <HolidayMobileStickyBar />
    </div>
  );
};

export default Index;
