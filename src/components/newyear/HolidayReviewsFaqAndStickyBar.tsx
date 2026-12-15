import { useEffect, useState } from "react";
import { Star, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

const REVIEW_SCREENSHOTS = [
  { id: "r1", author: "Ірина", image: "/lovable-uploads/review-iryna.png" },
  { id: "r2", author: "Артем", image: "/lovable-uploads/review-artem.png" },
  { id: "r3", author: "Мирослав", image: "/lovable-uploads/review-miroslav.png" },
  { id: "r4", author: "Олександр", image: "/lovable-uploads/review-oleksandr.png" },
  { id: "r5", author: "Віталій", image: "/lovable-uploads/review-vitalii.png" },
];

const HOLIDAY_FAQS = [
  {
    q: "Чи встигне листівка дійти до Різдва або Нового року?",
    a: "Так! Після того як ти створиш пісню та дизайн у студії, ми друкуємо, записуємо звук (для звукового формату) і відправляємо «Новою поштою». Зазвичай доставка по Україні займає 1–2 дні.",
  },
  {
    q: "Чим відрізняється звукова листівка (899 грн) від QR-листівки (249 грн)?",
    a: "Персональна пісня та індивідуальний дизайн однаково круті в обох варіантах. У класичній листівці (249 грн) отримувач сканує QR-код телефоном і слухає пісню на святковій веб-сторінці. У звуковій листівці-книжці (899 грн) всередині вбудовано справжній динамік і тактильну кнопку прямо на папері — достатньо натиснути пальцем, без телефону та інтернету.",
  },
  {
    q: "Чи потрібні батарейки або інтернет для звукової листівки?",
    a: "Нічого докуповувати не потрібно — все вже акуратно вмонтовано всередині листівки і заряджено. Листівка працює без телефону й інтернету, витримує сотні прослуховувань.",
  },
  {
    q: "А якщо мені не сподобається пісня?",
    a: "Ти слухаєш готові варіанти пісні перед друком і можеш перегенерувати її або змінити стиль без доплат. А якщо все одно не відчуєш «того самого» — ми повернемо 100% коштів без зайвих питань.",
  },
  {
    q: "Можна додати своє фото на обкладинку?",
    a: "Так! У студії є два варіанти на вибір: завантажити власне фото (спільне, сімейне, зимове) або згенерувати унікальну святкову ілюстрацію під вашу історію.",
  },
  {
    q: "Я не вмію писати вірші, і якою мовою буде пісня?",
    a: "Писати вірші не потрібно — ти просто ділишся 2–3 спогадами в чаті, а Листосик пише живий сучасний текст пісні. Основні мови — українська та російська (або англійська за бажанням).",
  },
];

export function HolidayReviewsAndGuarantee() {
  const { openOrderDialog } = useOrderDialog();

  return (
    <section className="py-14 sm:py-20 bg-white font-holiday-sans">
      <div className="container mx-auto max-w-5xl px-4 space-y-12 sm:space-y-16">
        {/* Real Client Reviews */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-7 sm:mb-9">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FCF9F4] border border-[#E8DFD1] px-4 py-1.5 mb-3">
              <div className="flex text-[#D49B38]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-[#142921]">
                500+ створених листівок
              </span>
            </div>
            <h2 className="font-holiday-serif text-3xl sm:text-4xl font-bold text-[#142921] leading-tight">
              Живі відгуки клієнтів
            </h2>
          </div>

          {/* Mobile swipeable review screenshots */}
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {REVIEW_SCREENSHOTS.map((rev) => (
              <div
                key={rev.id}
                className="snap-center shrink-0 w-[82vw] max-w-[320px] sm:w-auto sm:max-w-none rounded-2xl overflow-hidden border border-[#E8DFD1] bg-[#FCF9F4] p-2 shadow-sm flex items-center justify-center"
              >
                <img
                  src={rev.image}
                  alt={`Відгук клієнта ${rev.author}`}
                  loading="lazy"
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-[#7A6B57] sm:hidden">
            ← Гортай відгуки вбік →
          </p>
        </div>

        {/* Deep Pine Risk-Reversal Guarantee Banner */}
        <div className="rounded-[2rem] bg-[#142921] text-[#FCF9F4] p-6 sm:p-10 md:p-12 shadow-[0_24px_60px_-20px_rgba(20,41,33,0.45)] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-35 blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(216, 180, 114, 0.55) 0%, transparent 70%)",
            }}
          />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-2 text-[#EBD099] text-xs font-bold uppercase tracking-[0.16em]">
                <ShieldCheck className="w-4 h-4" />
                Гарантія емоцій 100%
              </div>
              <h3 className="font-holiday-serif text-2xl sm:text-3xl font-bold leading-snug">
                Не сподобається пісня — повернемо гроші без зайвих питань
              </h3>
              <p className="text-sm sm:text-base text-[#D7E0DB] leading-relaxed">
                Ти спершу слухаєш готові варіанти пісні та бачиш дизайн листівки, і лише після твого підтвердження ми відправляємо її у друк.
              </p>
            </div>
            <Button
              onClick={() => openOrderDialog("ny-guarantee-cta", "Створити новорічну листівку")}
              className="w-full md:w-auto shrink-0 bg-[#FCF9F4] hover:bg-white text-[#142921] rounded-full px-7 h-14 text-base font-extrabold shadow-lg transition-all active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 mr-2 text-[#9E2A2B]" />
              Створити свою листівку
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HolidayFaqSection() {
  const { openOrderDialog } = useOrderDialog();

  return (
    <section id="faq" className="py-14 sm:py-20 bg-[#FCF9F4] border-t border-[#EAE0D0] font-holiday-sans">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E2A2B] mb-2">
            Відповіді перед замовленням
          </p>
          <h2 className="font-holiday-serif text-3xl sm:text-4xl font-bold text-[#142921] leading-tight">
            Часті запитання
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {HOLIDAY_FAQS.map((item, idx) => (
            <AccordionItem
              key={idx}
              value={`ny-faq-${idx}`}
              className="rounded-2xl bg-white border border-[#E8DFD1] px-5 data-[state=open]:border-[#C89B54]/70 transition-colors"
            >
              <AccordionTrigger className="text-left text-[15px] sm:text-base font-bold text-[#142921] hover:text-[#9E2A2B] hover:no-underline py-5">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-[15px] text-[#4C5C54] leading-relaxed pb-5">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Final Holiday CTA Block */}
        <div className="mt-12 text-center space-y-4">
          <Button
            onClick={() => openOrderDialog("ny-final-cta", "Створити новорічну листівку")}
            className="w-full sm:w-auto bg-[#9E2A2B] hover:bg-[#842022] text-white rounded-full px-8 h-14 text-base font-bold shadow-[0_12px_28px_-6px_rgba(158,42,43,0.45)] transition-all active:scale-[0.98]"
          >
            Створити новорічну листівку
          </Button>
          <p className="text-xs sm:text-sm text-[#64736C] max-w-lg mx-auto">
            Доступні два формати: класична QR-листівка (249 грн) та звукова листівка з кнопкою (899 грн) — створення пісні, дизайн, друк і доставка включені.
          </p>
        </div>
      </div>
    </section>
  );
}

export function HolidayMobileStickyBar() {
  const { openOrderDialog } = useOrderDialog();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FCF9F4]/95 backdrop-blur-md border-t border-[#E4D9C8] px-4 py-3 shadow-[0_-8px_24px_rgba(20,41,33,0.12)] font-holiday-sans">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="min-w-0">
          <p className="text-xs font-extrabold text-[#142921] truncate">
            Новорічна листівка
          </p>
          <p className="text-[11px] font-medium text-[#5B6B63]">
            від 249 грн • 1–2 дні НП
          </p>
        </div>
        <Button
          onClick={() => openOrderDialog("ny-mobile-sticky-cta", "Замовити новорічну листівку")}
          className="bg-[#9E2A2B] hover:bg-[#842022] text-white rounded-full px-5 h-11 text-sm font-bold shrink-0 shadow-md active:scale-[0.98]"
        >
          Замовити
        </Button>
      </div>
    </div>
  );
}
