import { CalendarClock, MessageCircleHeart, Music, PackageCheck, ArrowRight } from "lucide-react";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

const PROCESS_STEPS = [
  {
    step: "01",
    icon: MessageCircleHeart,
    time: "1 хвилина",
    title: "Ділишся теплими деталями",
    text: "У простому чаті Листосик питає про людину, спільні моменти року та побажання. Жодних складних форм і вміння писати вірші.",
  },
  {
    step: "02",
    icon: Music,
    time: "2 хвилини",
    title: "Обираєш пісню та дизайн",
    text: "Отримуєш готові варіанти пісні в обраному стилі й голосі. Завантажуєш спільне фото або генеруєш новорічну ілюстрацію.",
  },
  {
    step: "03",
    icon: PackageCheck,
    time: "1–2 дні",
    title: "Друк і доставка під ялинку",
    text: "Ми друкуємо листівку, записуємо пісню та відправляємо «Новою поштою» у будь-яке місто України.",
  },
];

export function NewYearProcessAndDelivery() {
  const { openOrderDialog } = useOrderDialog();

  return (
    <section id="how-it-works" className="scroll-mt-14 bg-[#F2ECE2] py-12 sm:py-20 ny-grain">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl sm:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B8293D]">
            Усе просто — навіть з телефона
          </p>
          <h2 className="ny-display text-3xl font-bold leading-[1.08] text-[#133128] sm:text-5xl">
            3 хвилини в студії — і подарунок уже в дорозі
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#56635D] sm:text-base">
            Оформлюєш замовлення, отримуєш доступ до студії — і далі все займає лічені хвилини.
          </p>
        </div>

        {/* Mobile-friendly vertical timeline / Desktop 3-column */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {PROCESS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex items-start gap-4 rounded-3xl border border-[#133128]/10 bg-[#FAF7F2] p-5 shadow-sm md:flex-col md:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#133128] text-[#E8D2A6]">
                  <Icon className="h-5 w-5" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#B8293D]">
                      Крок {item.step}
                    </span>
                    <span className="text-xs text-[#56635D]">· {item.time}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-[#133128]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#56635D]">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Honest Holiday Delivery Assurance Card */}
        <div className="mt-6 overflow-hidden rounded-[2rem] bg-[#133128] p-6 text-[#FAF7F2] shadow-xl sm:mt-8 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8D2A6]/15 text-[#E8D2A6]">
                <CalendarClock className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E8D2A6]">
                  Встигаємо до свят
                </p>
                <h3 className="ny-display mt-1 text-2xl font-bold leading-snug text-[#FAF7F2] sm:text-3xl">
                  Оформлюй зараз — щоб подарунок точно був під ялинкою
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/80">
                  Перед Різдвом та Новим роком Нова пошта працює на максимумі. Одразу після того, як
                  ти затвердиш пісню в студії, ми передаємо листівку в друк і відправляємо
                  найближчим рейсом (1–2 дні по Україні).
                </p>
              </div>
            </div>

            <button
              id="ny-delivery-cta"
              type="button"
              onClick={() => openOrderDialog("new-year-delivery-banner", "Встигнути до свят")}
              className="inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[#E8D2A6] px-7 py-3.5 text-sm font-extrabold text-[#133128] shadow-md transition-all hover:bg-[#f0deba] active:scale-[0.98]"
            >
              <span>Почати створення</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
