import { useEffect, useState } from "react";
import { FooterExperiment } from "@/components/sections/footer-experiment";
import { March8Header } from "@/components/march-8/March8Header";
import { March8Hero } from "@/components/march-8/March8Hero";
import { March8VideoCases } from "@/components/march-8/March8VideoCases";
import { March8Recipients } from "@/components/march-8/March8Recipients";
import { March8Formats } from "@/components/march-8/March8Formats";
import { March8ProcessAndDelivery } from "@/components/march-8/March8ProcessAndDelivery";
import { March8ReviewsAndTrust } from "@/components/march-8/March8ReviewsAndTrust";
import { March8FaqAndCta } from "@/components/march-8/March8FaqAndCta";
import { posthog } from "@/providers/PostHogProvider";
import "@/components/march-8/march8.css";

export type March8ProductFormat = "sound" | "qr";

const SEO_TITLE = "Листівка з піснею на 8 березня — персональний подарунок | Листосик";
const SEO_DESCRIPTION =
  "Створи персональну пісню для мами, коханої, бабусі чи подруги та справжню фізичну листівку до 8 березня (з QR-кодом або звуковою кнопкою Play). Створення за 3 хвилини, доставка Новою поштою 1–2 дні по Україні.";

export default function March8Landing() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<March8ProductFormat>("sound");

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
      slug: "8-bereznya",
      variant: "march8-mobile-conversion",
    });
  }, []);

  const scrollToVideoCases = () => {
    const el = document.querySelector("#video-cases");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="m8-page min-h-screen overflow-x-clip antialiased selection:bg-[#F6DFB8] selection:text-[#1D3A34]">
      <March8Header />

      <main>
        <March8Hero
          selectedFormat={selectedFormat}
          onSelectFormat={setSelectedFormat}
          onWatchCasesClick={scrollToVideoCases}
        />
        <March8VideoCases onModalStateChange={setIsVideoModalOpen} />
        <March8Recipients
          selectedFormat={selectedFormat}
          onSelectFormat={setSelectedFormat}
        />
        <March8Formats />
        <March8ProcessAndDelivery />
        <March8ReviewsAndTrust />
        <March8FaqAndCta hideStickyBar={isVideoModalOpen} />
      </main>

      {/* Extra bottom padding on mobile so sticky CTA bar does not cover footer copyright */}
      <div className="pb-20 md:pb-0">
        <FooterExperiment />
      </div>
    </div>
  );
}
