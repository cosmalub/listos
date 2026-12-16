import { useEffect, useState } from "react";
import { ArrowRight, QrCode, Volume2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { VALENTINE_FAQ } from "@/data/valentineData";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

interface ValentineFaqAndCtaProps {
  hideStickyBar?: boolean;
}

export function ValentineFaqAndCta({ hideStickyBar = false }: ValentineFaqAndCtaProps) {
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
      <section id="faq" className="scroll-mt-14 bg-[#F6EBE8] py-12 sm:py-20 val-grain">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-8 text-center sm:mb-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C8284B]">
              Важливі деталі
            </p>
            <h2 className="val-display text-3xl font-bold leading-[1.08] text-[#3B1020] sm:text-5xl">
              Часті запитання перед 14&nbsp;лютого
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {VALENTINE_FAQ.map((item, idx) => (
              <AccordionItem
                key={idx}
                value={`val-faq-${idx}`}
                className="rounded-2xl border border-[#3B1020]/10 bg-[#FDF8F6] px-5 transition-colors data-[state=open]:border-[#3B1020]/25"
              >
                <AccordionTrigger className="py-4 text-left text-[15px] font-bold leading-snug text-[#3B1020] hover:no-underline sm:py-5 sm:text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-[#694F58] sm:text-[15px]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final Romantic CTA */}
      <section className="relative overflow-hidden bg-[#3B1020] py-14 text-[#FDF8F6] sm:py-20 val-grain">
        <div
          className="pointer-events-none absolute -top-20 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #E15B78 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F3C9C0]">
            Подарунок, який залишається в серці
          </p>
          <h2 className="val-display text-3xl font-bold leading-[1.06] text-[#FDF8F6] sm:text-5xl">
            Нехай цього 14&nbsp;лютого зазвучить{" "}
            <em className="italic text-[#F3C9C0]">ваша власна пісня</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#FDF8F6]/80 sm:text-base">
            Обери формат, оформи замовлення — і вже за 3 хвилини в студії почуєш перші варіанти
            пісні про вашу історію кохання.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              id="val-final-cta-sound"
              type="button"
              onClick={() =>
                openOrderDialog("valentine-final-sound", "Звукова книжка · 899 грн")
              }
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#C8284B] px-7 text-sm font-bold text-white shadow-lg shadow-black/25 transition-all hover:bg-[#A81E3C] active:scale-[0.98] sm:text-base"
            >
              <Volume2 className="h-4 w-4 shrink-0" />
              <span>Звукова з кнопкою · 899 грн</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>

            <button
              id="val-final-cta-qr"
              type="button"
              onClick={() => openOrderDialog("valentine-final-qr", "Паперова з QR · 249 грн")}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#F3C9C0]/40 bg-[#FDF8F6]/10 px-7 text-sm font-bold text-[#FDF8F6] transition-all hover:bg-[#FDF8F6]/20 active:scale-[0.98] sm:text-base"
            >
              <QrCode className="h-4 w-4 shrink-0 text-[#F3C9C0]" />
              <span>Класична QR · 249 грн</span>
            </button>
          </div>

          <p className="mt-5 text-xs text-[#FDF8F6]/65">
            Доставка Новою поштою 1–2 дні по Україні · 100% гарантія повернення коштів
          </p>
        </div>
      </section>

      {/* Mobile-Only Sticky Bottom Conversion Bar */}
      {showSticky && !isOrderOpen && !hideStickyBar && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#3B1020]/15 bg-[#FDF8F6] px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-10px_28px_rgba(59,16,32,0.16)] md:hidden"
          role="region"
          aria-label="Швидке замовлення"
        >
          <div className="mx-auto flex max-w-md items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold text-[#3B1020]">
                Валентинка з піснею
              </p>
              <p className="text-[11px] font-medium text-[#694F58]">
                від 249 грн · Нова пошта 1–2 дні
              </p>
            </div>
            <button
              id="val-sticky-mobile-cta"
              type="button"
              onClick={() => openOrderDialog("valentine-sticky-bar", "Створити листівку")}
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-[#C8284B] px-5 text-sm font-bold text-white shadow-md active:scale-[0.97]"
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
