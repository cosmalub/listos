import { useEffect, useState } from "react";
import { FooterExperiment } from "@/components/sections/footer-experiment";
import { ValentineHeader } from "@/components/valentine/ValentineHeader";
import { ValentineHero } from "@/components/valentine/ValentineHero";
import { ValentineVideoCases } from "@/components/valentine/ValentineVideoCases";
import { ValentineRecipients } from "@/components/valentine/ValentineRecipients";
import { ValentineFormats } from "@/components/valentine/ValentineFormats";
import { ValentineProcessAndDelivery } from "@/components/valentine/ValentineProcessAndDelivery";
import { ValentineReviewsAndTrust } from "@/components/valentine/ValentineReviewsAndTrust";
import { ValentineFaqAndCta } from "@/components/valentine/ValentineFaqAndCta";
import { posthog } from "@/providers/PostHogProvider";
import "@/components/valentine/valentine.css";

export type ValentineProductFormat = "sound" | "qr";

const SEO_TITLE = "Валентинка з піснею — персональний подарунок на 14 лютого | Листосик";
const SEO_DESCRIPTION =
  "Створи персональну пісню про вашу історію кохання та справжню фізичну валентинку (з QR-кодом або звуковою кнопкою Play). Створення за 3 хвилини, доставка Новою поштою 1–2 дні по Україні.";

export default function ValentineNew() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<ValentineProductFormat>("sound");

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
      slug: "den-svyatoho-valentyna",
      variant: "valentine-mobile-conversion",
    });
  }, []);

  const scrollToVideoCases = () => {
    const el = document.querySelector("#video-cases");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="val-page min-h-screen overflow-x-clip antialiased selection:bg-[#F3C9C0] selection:text-[#3B1020]">
      <ValentineHeader />

      <main>
        <ValentineHero
          selectedFormat={selectedFormat}
          onSelectFormat={setSelectedFormat}
          onWatchCasesClick={scrollToVideoCases}
        />
        <ValentineVideoCases onModalStateChange={setIsVideoModalOpen} />
        <ValentineRecipients
          selectedFormat={selectedFormat}
          onSelectFormat={setSelectedFormat}
        />
        <ValentineFormats />
        <ValentineProcessAndDelivery />
        <ValentineReviewsAndTrust />
        <ValentineFaqAndCta hideStickyBar={isVideoModalOpen} />
      </main>

      {/* Extra bottom padding on mobile so sticky CTA bar does not cover footer copyright */}
      <div className="pb-20 md:pb-0">
        <FooterExperiment />
      </div>
    </div>
  );
}
