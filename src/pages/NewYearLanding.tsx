import { useEffect, useState } from "react";
import { FooterExperiment } from "@/components/sections/footer-experiment";
import { NewYearHeader } from "@/components/new-year/NewYearHeader";
import { NewYearHero } from "@/components/new-year/NewYearHero";
import { NewYearVideoCases } from "@/components/new-year/NewYearVideoCases";
import { NewYearRecipients } from "@/components/new-year/NewYearRecipients";
import { NewYearFormats } from "@/components/new-year/NewYearFormats";
import { NewYearProcessAndDelivery } from "@/components/new-year/NewYearProcessAndDelivery";
import { NewYearReviewsAndTrust } from "@/components/new-year/NewYearReviewsAndTrust";
import { NewYearFaqAndCta } from "@/components/new-year/NewYearFaqAndCta";
import { posthog } from "@/providers/PostHogProvider";
import "@/components/new-year/new-year.css";

export type NewYearProductFormat = "sound" | "qr";

const SEO_TITLE = "Новорічна музична листівка — персональна пісня під ялинку | Листосик";
const SEO_DESCRIPTION =
  "Створи персональну новорічну пісню про вашу історію та фізичну листівку (з QR-кодом або звуковою кнопкою). Створення за 3 хвилини, доставка Новою поштою 1–2 дні по Україні.";

export default function NewYearLanding() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<NewYearProductFormat>("sound");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = SEO_TITLE;

    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.getAttribute("content") ?? null;
    descriptionTag?.setAttribute("content", SEO_DESCRIPTION);

    return () => {
      document.title = previousTitle;
      if (previousDescription !== null) {
        descriptionTag?.setAttribute("content", previousDescription);
      }
    };
  }, []);

  useEffect(() => {
    posthog.capture("occasion_view", {
      slug: "novyi-rik",
      variant: "new-year-mobile-conversion",
    });
  }, []);

  const scrollToVideoCases = () => {
    const el = document.querySelector("#video-cases");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="ny-page min-h-screen overflow-x-clip antialiased selection:bg-[#E8D2A6] selection:text-[#133128]">
      <NewYearHeader />

      <main>
        <NewYearHero
          selectedFormat={selectedFormat}
          onSelectFormat={setSelectedFormat}
          onWatchCasesClick={scrollToVideoCases}
        />
        <NewYearVideoCases onModalStateChange={setIsVideoModalOpen} />
        <NewYearRecipients
          selectedFormat={selectedFormat}
          onSelectFormat={setSelectedFormat}
        />
        <NewYearFormats />
        <NewYearProcessAndDelivery />
        <NewYearReviewsAndTrust />
        <NewYearFaqAndCta hideStickyBar={isVideoModalOpen} />
      </main>

      {/* Extra bottom padding on mobile so sticky CTA bar does not cover footer copyright */}
      <div className="pb-20 md:pb-0">
        <FooterExperiment />
      </div>
    </div>
  );
}
