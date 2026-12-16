import { useEffect, useState } from "react";
import { ArrowRight, QrCode, Volume2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HOME_FAQ } from "@/data/homeData";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

interface HomeFaqAndCtaProps {
  hideStickyBar?: boolean;
}

export function HomeFaqAndCta({ hideStickyBar = false }: HomeFaqAndCtaProps) {
  const { isOpen: isOrderOpen, openOrderDialog } = useOrderDialog();
  const [showSticky, setShowSticky] = useState(false);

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
      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-14 bg-[#F3ECE7] py-12 sm:py-20 home-grain">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-8 text-center sm:mb-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C93B6B]">
              Важливі деталі
            </p>
            <h2 className="home-display text-3xl font-bold leading-[1.08] text-[#241734] sm:text-5xl">
              Часті запитання
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {HOME_FAQ.map((item, idx) => (
              <AccordionItem
                key={idx}
                value={`home-faq-${idx}`}
                className="rounded-2xl border border-[#241734]/10 bg-[#FAF7F4] px-5 transition-colors data-[state=open]:border-[#241734]/25"
              >
                <AccordionTrigger className="py-4 text-left text-[15px] font-bold leading-snug text-[#241734] hover:no-underline sm:py-5 sm:text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-[#5E5469] sm:text-[15px]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final High-Converting CTA */}
      <section className="relative overflow-hidden bg-[#241734] py-14 text-[#FAF7F4] sm:py-20 home-grain">
        <div
          className="pointer-events-none absolute -top-20 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #F2C9B6 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F2C9B6]">
            Подарунок, який залишається назавжди
          </p>
          <h2 className="home-display text-3xl font-bold leading-[1.06] text-[#FAF7F4] sm:text-5xl">
            Нехай важливі слова нарешті{" "}
            <em className="italic text-[#F2C9B6]">зазвучать по-справжньому</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#FAF7F4]/80 sm:text-base">
            Обери формат, оформи замовлення — і вже за 3 хвилини в студії почуєш перші варіанти
            пісні про вашу історію.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              id="home-final-cta-sound"
              type="button"
              onClick={() =>
                openOrderDialog("home-final-sound", "Звукова листівка · 899 грн")
              }
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#C93B6B] px-7 text-sm font-bold text-white shadow-lg shadow-black/25 transition-all hover:bg-[#AD2D58] active:scale-[0.98] sm:text-base"
            >
              <Volume2 className="h-4 w-4 shrink-0" />
              <span>Звукова книжка · 899 грн</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>

            <button
              id="home-final-cta-qr"
              type="button"
              onClick={() => openOrderDialog("home-final-qr", "QR-листівка · 249 грн")}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#F2C9B6]/40 bg-[#FAF7F4]/10 px-7 text-sm font-bold text-[#FAF7F4] transition-all hover:bg-[#FAF7F4]/20 active:scale-[0.98] sm:text-base"
            >
              <QrCode className="h-4 w-4 shrink-0 text-[#F2C9B6]" />
              <span>Паперова з QR · 249 грн</span>
            </button>
          </div>

          <p className="mt-5 text-xs text-[#FAF7F4]/65">
            Доставка Новою поштою 1–2 дні по Україні · 100% гарантія повернення коштів
          </p>
        </div>
      </section>

      {/* Mobile-Only Sticky Bottom Conversion Bar */}
      {showSticky && !isOrderOpen && !hideStickyBar && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#241734]/15 bg-[#FAF7F4] px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-10px_28px_rgba(36,23,52,0.16)] md:hidden"
          role="region"
          aria-label="Швидке замовлення"
        >
          <div className="mx-auto flex max-w-md items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold text-[#241734]">
                Персональна пісня-листівка
              </p>
              <p className="text-[11px] font-medium text-[#5E5469]">
                від 249 грн · Нова пошта 1–2 дні
              </p>
            </div>
            <button
              id="home-sticky-mobile-cta"
              type="button"
              onClick={() => openOrderDialog("home-sticky-bar", "Створити листівку")}
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-[#C93B6B] px-5 text-sm font-bold text-white shadow-md active:scale-[0.97]"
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
