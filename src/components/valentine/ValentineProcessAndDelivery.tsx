import { ArrowRight, CalendarHeart, MessageCircleHeart, Music, PackageCheck } from "lucide-react";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

const PROCESS_STEPS = [
  {
    step: "01",
    icon: MessageCircleHeart,
    time: "1 хвилина",
    title: "Ділишся вашою історією",
    text: "У простому чаті Листосик питає про знайомство, спільні жарти й почуття. Не потрібно вміти римувати чи писати вірші.",
  },
  {
    step: "02",
    icon: Music,
    time: "2 хвилини",
    title: "Обираєш пісню та обкладинку",
    text: "Слухаєш варіанти в улюбленому стилі й голосі. Додаєш ваше спільне фото або генеруєш романтичну ілюстрацію.",
  },
  {
    step: "03",
    icon: PackageCheck,
    time: "1–2 дні",
    title: "Друк і доставка до 14 лютого",
    text: "Ми друкуємо валентинку, записуємо пісню та оперативно відправляємо «Новою поштою» по всій Україні.",
  },
];

export function ValentineProcessAndDelivery() {
  const { openOrderDialog } = useOrderDialog();

  return (
    <section id="how-it-works" className="scroll-mt-14 bg-[#F6EBE8] py-12 sm:py-20 val-grain">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl sm:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C8284B]">
            Усе просто — навіть з телефона
          </p>
          <h2 className="val-display text-3xl font-bold leading-[1.08] text-[#3B1020] sm:text-5xl">
            3 хвилини в студії — і валентинка вже в дорозі
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#694F58] sm:text-base">
            Оформлюєш замовлення, отримуєш доступ до студії — і далі все займає лічені хвилини.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {PROCESS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex items-start gap-4 rounded-3xl border border-[#3B1020]/10 bg-[#FDF8F6] p-5 shadow-sm md:flex-col md:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#3B1020] text-[#F3C9C0]">
                  <Icon className="h-5 w-5" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#C8284B]">
                      Крок {item.step}
                    </span>
                    <span className="text-xs text-[#694F58]">· {item.time}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-[#3B1020]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#694F58]">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Delivery Assurance Card */}
        <div className="mt-6 overflow-hidden rounded-[2rem] bg-[#3B1020] p-6 text-[#FDF8F6] shadow-xl sm:mt-8 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F3C9C0]/15 text-[#F3C9C0]">
                <CalendarHeart className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F3C9C0]">
                  Встигаємо до 14 лютого
                </p>
                <h3 className="val-display mt-1 text-2xl font-bold leading-snug text-[#FDF8F6] sm:text-3xl">
                  Оформлюй заздалегідь — щоб валентинка чекала на побаченні
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#FDF8F6]/80">
                  Одразу після того, як ти затвердиш пісню й дизайн у студії, ми передаємо
                  листівку в друк і відправляємо найближчим рейсом «Нової пошти» (1–2 дні по
                  Україні).
                </p>
              </div>
            </div>

            <button
              id="val-delivery-cta"
              type="button"
              onClick={() => openOrderDialog("valentine-delivery-banner", "Встигнути до 14 лютого")}
              className="inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[#F3C9C0] px-7 py-3.5 text-sm font-extrabold text-[#3B1020] shadow-md transition-all hover:bg-[#f7d8d1] active:scale-[0.98]"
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
