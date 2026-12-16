import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { HeaderExperiment } from "@/components/sections/header-experiment";
import { FooterExperiment } from "@/components/sections/footer-experiment";
import { FaqSectionMain } from "@/components/sections/faq-section-main";
import { OccasionHero } from "@/components/occasion/OccasionHero";
import { OccasionProductFormats } from "@/components/occasion/OccasionProductFormats";
import {
    OccasionFinalCta,
    OccasionHowItWorksSection,
    OccasionSituationSection,
    OccasionSongIdeasSection,
} from "@/components/occasion/OccasionLandingSections";
import { getOccasionBySlug } from "@/data/occasionData";
import { posthog } from "@/providers/PostHogProvider";
import NewYearLanding from "./NewYearLanding";
import ValentineNew from "./ValentineNew";
import March8Landing from "./March8Landing";
import NotFound from "./NotFound";

const OccasionLandingPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const isNewYear = slug === "novyi-rik";
    const isValentine = slug === "den-svyatoho-valentyna";
    const isMarch8 = slug === "8-bereznya";
    const isCustomLanding = isNewYear || isValentine || isMarch8;
    const occasion = getOccasionBySlug(slug);

    // Перехід із каталогу на головній має починатись з початку сторінки.
    useEffect(() => {
        if (isCustomLanding) return;
        window.scrollTo(0, 0);
    }, [slug, isCustomLanding]);

    // SEO: title і description беруться з конфігурації приводу.
    useEffect(() => {
        if (isCustomLanding || !occasion) return;

        const previousTitle = document.title;
        document.title = occasion.seoTitle;

        const descriptionTag = document.querySelector('meta[name="description"]');
        const previousDescription = descriptionTag?.getAttribute("content") ?? null;
        descriptionTag?.setAttribute("content", occasion.seoDescription);

        return () => {
            document.title = previousTitle;
            if (previousDescription !== null) {
                descriptionTag?.setAttribute("content", previousDescription);
            }
        };
    }, [occasion, isCustomLanding]);

    useEffect(() => {
        if (isCustomLanding || !occasion) return;
        posthog.capture('occasion_view', { slug: occasion.slug });
    }, [occasion, isCustomLanding]);

    if (isNewYear) {
        return <NewYearLanding />;
    }

    if (isValentine) {
        return <ValentineNew />;
    }

    if (isMarch8) {
        return <March8Landing />;
    }

    if (!occasion) {
        return <NotFound />;
    }

    return (
        <div className="min-h-screen bg-white">
            <HeaderExperiment ctaLabel="Створити листівку" />

            <OccasionHero occasion={occasion} />
            <OccasionSituationSection occasion={occasion} />
            <OccasionSongIdeasSection occasion={occasion} />
            <OccasionProductFormats occasion={occasion} />
            <OccasionHowItWorksSection />
            <OccasionFinalCta occasion={occasion} />
            <FaqSectionMain />

            <FooterExperiment />
        </div>
    );
};

export default OccasionLandingPage;
