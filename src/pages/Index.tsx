import { useEffect, useState } from "react";
import { FooterExperiment } from "@/components/sections/footer-experiment";
import { HomeHeader } from "@/components/home/HomeHeader";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeExamples } from "@/components/home/HomeExamples";
import { HomeVideoCases } from "@/components/home/HomeVideoCases";
import { HomeFormats } from "@/components/home/HomeFormats";
import { HomeOccasionsStrip } from "@/components/home/HomeOccasionsStrip";
import { HomeProcessAndReviews } from "@/components/home/HomeProcessAndReviews";
import { HomeFaqAndCta } from "@/components/home/HomeFaqAndCta";
import "@/components/home/home.css";

export type HomeProductFormat = "sound" | "qr";

const Index = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<HomeProductFormat>("sound");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToExamples = () => {
    const el = document.querySelector("#examples");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="home-page min-h-screen overflow-x-clip antialiased selection:bg-[#F2C9B6] selection:text-[#241734]">
      <HomeHeader />

      <main>
        <HomeHero
          selectedFormat={selectedFormat}
          onSelectFormat={setSelectedFormat}
          onListenExamplesClick={scrollToExamples}
        />
        <HomeExamples
          selectedFormat={selectedFormat}
          onSelectFormat={setSelectedFormat}
        />
        <HomeVideoCases onModalStateChange={setIsVideoModalOpen} />
        <HomeFormats />
        <HomeOccasionsStrip />
        <HomeProcessAndReviews />
        <HomeFaqAndCta hideStickyBar={isVideoModalOpen} />
      </main>

      {/* Extra bottom padding on mobile so sticky CTA bar does not cover footer copyright */}
      <div className="pb-20 md:pb-0">
        <FooterExperiment />
      </div>
    </div>
  );
};

export default Index;
