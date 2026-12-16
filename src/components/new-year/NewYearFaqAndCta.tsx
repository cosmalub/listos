import { useEffect, useState } from "react";
import { ArrowRight, QrCode, Volume2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { NEW_YEAR_FAQ } from "@/data/newYearData";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

interface NewYearFaqAndCtaProps {
  hideStickyBar?: boolean;
}

export function NewYearFaqAndCta({ hideStickyBar = false }: NewYearFaqAndCtaProps) {
  const { isOpen: isOrderOpen, openOrderDialog } = useOrderDialog();
  const [showSticky, setShowSticky] = useState(false);

  // Show mobile sticky CTA bar once user scrolls past the Hero section
  useEffect(() => {
    const handleScroll = () => {
      setShowSticky(window.scrollY > 460);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Holiday FAQ Section */}
      <section id="faq" className="scroll-mt-14 bg-[#F2ECE2] py-12 sm:py-20 ny-grain">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-8 text-center sm:mb-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B8293D]">
              Важливі деталі
            </p>
            <h2 className="ny-display text-3xl font-bold leading-[1.08] text-[#133128] sm:text-5xl">
              Часті запитання перед святами
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {NEW_YEAR_FAQ.map((item, idx) => (
              <AccordionItem
                key={idx}
                value={`ny-faq-${idx}`}
                className="rounded-2xl border border-[#133128]/10 bg-[#FAF7F2] px-5 transition-colors data-[state=open]:border-[#133128]/25"
              >
                <AccordionTrigger className="py-4 text-left text-[15px] font-bold leading-snug text-[#133128] hover:no-underline sm:py-5 sm:text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-[#56635D] sm:text-[15px]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final High-Converting Holiday CTA */}
      <section className="relative overflow-hidden bg-[#133128] py-14 text-[#FAF7F2] sm:py-20 ny-grain">
        <div
          className="pointer-events-none absolute -top-20 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #D8A956 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#E8D2A6]">
            Подарунок, який не припадає пилом
          </p>
          <h2 className="ny-display text-3xl font-bold leading-[1.06] text-[#FAF7F2] sm:text-5xl">
            Нехай цього року під ялинкою звучать{" "}
            <em className="italic text-[#E8D2A6]">ваші справжні слова</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#FAF7F2]/80 sm:text-base">
            Обери формат, оформи замовлення — і вже за 3 хвилини в студії почуєш перші варіанти
            пісні про вашу історію.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              id="ny-final-cta-sound"
              type="button"
              onClick={() =>
                openOrderDialog("new-year-final-sound", "Звукова листівка · 899 грн")
              }
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#B8293D] px-7 text-sm font-bold text-white shadow-lg shadow-black/25 transition-all hover:bg-[#9C1F31] active:scale-[0.98] sm:text-base"
            >
              <Volume2 className="h-4 w-4 shrink-0" />
              <span>Звукова з кнопкою · 899 грн</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>

            <button
              id="ny-final-cta-qr"
              type="button"
              onClick={() => openOrderDialog("new-year-final-qr", "QR-листівка · 249 грн")}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#E8D2A6]/40 bg-[#FAF7F2]/10 px-7 text-sm font-bold text-[#FAF7F2] transition-all hover:bg-[#FAF7F2]/20 active:scale-[0.98] sm:text-base"
            >
              <QrCode className="h-4 w-4 shrink-0 text-[#E8D2A6]" />
              <span>Класична QR · 249 грн</span>
            </button>
          </div>

          <p className="mt-5 text-xs text-[#FAF7F2]/65">
            Доставка Новою поштою 1–2 дні по Україні · 100% гарантія повернення коштів
          </p>
        </div>
      </section>

      {/* Mobile-Only Sticky Bottom Conversion Bar (Meta Ads Thumb Ergonomics) */}
      {showSticky && !isOrderOpen && !hideStickyBar && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#133128]/15 bg-[#FAF7F2] px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_rgba(19,49,40,0.16)] md:hidden"
          role="region"
          aria-label="Швидке замовлення"
        >
          <div className="mx-auto flex max-w-md items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold text-[#133128]">
                Новорічна пісня-листівка
              </p>
              <p className="text-[11px] font-medium text-[#56635D]">
                від 249 грн · Нова пошта 1–2 дні
              </p>
            </div>
            <button
              id="ny-sticky-mobile-cta"
              type="button"
              onClick={() => openOrderDialog("new-year-sticky-bar", "Створити листівку")}
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-[#B8293D] px-5 text-sm font-bold text-white shadow-md active:scale-[0.97]"
            >
              <span>Створити</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
