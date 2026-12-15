import { Link } from "react-router-dom";
import { ArrowRight, Heart, Gift, Briefcase, Globe } from "lucide-react";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

const HOLIDAY_AUDIENCES = [
  {
    id: "parents",
    icon: Heart,
    label: "Мамі та батькам",
    hook: "Коли хочеться сказати «дякую» за весь рік",
    text: "Згадай їхні теплі фрази, родинний стіл і турботу — вони переслухають цю пісню десятки разів.",
    source: "ny-audience-parents-sound",
    cta: "Створити для батьків",
  },
  {
    id: "partner",
    icon: Gift,
    label: "Коханій людині",
    hook: "Підсумки вашого 2026 року в одній пісні",
    text: "Подорожі, спільні жарти, ранкова кава — особистий подарунок, що затьмарить будь-який бокс.",
    source: "ny-audience-partner-sound",
    cta: "Створити для коханих",
  },
  {
    id: "santa",
    icon: Briefcase,
    label: "Таємний Санта / Колезі",
    hook: "Замість чергової чашки чи шкарпеток",
    text: "Стильна пісня про дедлайни, зум і американо — без жодного пафосу, від якої сміється весь офіс.",
    source: "ny-audience-santa-qr",
    cta: "Ідея для Таємного Санти",
  },
  {
    id: "distance",
    icon: Globe,
    label: "Близьким на відстані",
    hook: "Обійми, що зазвучать через кілометри",
    text: "Для рідних та друзів в іншому місті — коли не можете бути за одним столом, але серцем поруч.",
    source: "ny-audience-distance-sound",
    cta: "Передати тепло",
  },
];

const CREATION_STEPS = [
  {
    num: "01",
    title: "Обираєш формат і залишаєш заявку",
    text: "Одразу отримуєш персональний доступ до студії Листосика — усе зручно відкривається просто на телефоні.",
  },
  {
    num: "02",
    title: "3 хвилини в чаті → пісня та обкладинка",
    text: "Пишеш пару живих деталей про людину, слухаєш готові варіанти пісні й обираєш дизайн (своє фото або ілюстрація).",
  },
  {
    num: "03",
    title: "Записуємо, друкуємо і надсилаємо",
    text: "Ми акуратно виготовляємо твою листівку й відправляємо «Новою поштою» за 1–2 дні по всій Україні.",
  },
];

export function HolidayAudienceAndStepsSection() {
  const { openOrderDialog } = useOrderDialog();

  return (
    <>
      {/* Who buys for New Year / Christmas */}
      <section id="for-whom" className="py-14 sm:py-20 bg-white border-t border-[#EFE7DA] font-holiday-sans">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E2A2B] mb-2">
              Ідеї новорічних подарунків
            </p>
            <h2 className="font-holiday-serif text-3xl sm:text-4xl font-bold text-[#142921] leading-tight">
              Кому дарують Листосика на свята?
            </h2>
            <p className="text-sm sm:text-base text-[#506159] mt-2">
              Листосик підлаштовує тон і слова під кожну людину — від ніжної балади для мами до драйвового хіта для колеги.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {HOLIDAY_AUDIENCES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex flex-col rounded-3xl bg-[#FCF9F4] border border-[#E8DFD1] p-5 sm:p-6 hover:border-[#C89B54] transition-colors"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#142921] text-[#EBD099]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#9E2A2B]">
                      {item.label}
                    </span>
                  </div>

                  <h3 className="font-holiday-serif text-xl font-bold text-[#142921] leading-snug mb-2">
                    {item.hook}
                  </h3>
                  <p className="text-sm text-[#4D5D55] leading-relaxed mb-5 flex-1">
                    {item.text}
                  </p>

                  <button
                    type="button"
                    onClick={() => openOrderDialog(item.source, item.cta)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#9E2A2B] hover:text-[#7A1D1F] transition-colors w-fit"
                  >
                    {item.cta}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-7 text-center">
            <Link
              to="/povody/den-narodzhennia"
              className="text-xs sm:text-sm font-medium text-[#5A6B62] hover:text-[#142921] underline underline-offset-4"
            >
              Потрібна листівка на день народження чи інший привід? Дивитись інші приводи →
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works — 3 minutes on phone */}
      <section id="how-it-works" className="py-14 sm:py-20 bg-[#F7F1E8] border-y border-[#EAE0D0] font-holiday-sans">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E2A2B] mb-2">
              Просто з телефона
            </p>
            <h2 className="font-holiday-serif text-3xl sm:text-4xl font-bold text-[#142921] leading-tight">
              Як створити за 3 хвилини
            </h2>
            <p className="text-sm sm:text-base text-[#506159] mt-2">
              Не потрібно вміти писати вірші чи знати ноти — Листосик мʼяко проведе крок за кроком.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {CREATION_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-3xl bg-white border border-[#E8DFD1] p-6 shadow-sm flex flex-col"
              >
                <span className="font-holiday-serif text-3xl font-bold text-[#C89B54] mb-3">
                  {step.num}
                </span>
                <h3 className="text-lg font-bold text-[#142921] mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4F5F57] leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
