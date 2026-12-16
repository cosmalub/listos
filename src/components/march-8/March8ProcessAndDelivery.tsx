import { ArrowRight, CalendarClock, MessageCircleHeart, Music, PackageCheck } from "lucide-react";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

const PROCESS_STEPS = [
  {
    step: "01",
    icon: MessageCircleHeart,
    time: "1 хвилина",
    title: "Ділишся теплими деталями",
    text: "У простому чаті Листосик питає про маму, кохану чи бабусю, важливі спогади й слова подяки. Вміти римувати не потрібно.",
  },
  {
    step: "02",
    icon: Music,
    time: "2 хвилини",
    title: "Обираєш пісню та дизайн",
    text: "Слухаєш варіанти в обраному стилі й голосі. Завантажуєш ваше спільне фото або генеруєш ніжну весняну ілюстрацію.",
  },
  {
    step: "03",
    icon: PackageCheck,
    time: "1–2 дні",
    title: "Друк і доставка до 8 березня",
    text: "Ми друкуємо листівку, записуємо пісню та відправляємо «Новою поштою» у будь-яке місто України.",
  },
];

export function March8ProcessAndDelivery() {
  const { openOrderDialog } = useOrderDialog();

  return (
    <section id="how-it-works" className="scroll-mt-14 bg-[#F5EFE8] py-12 sm:py-20 m8-grain">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl sm:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D4476A]">
            Усе просто — навіть з телефона
          </p>
          <h2 className="m8-display text-3xl font-bold leading-[1.08] text-[#1D3A34] sm:text-5xl">
            3 хвилини в студії — і подарунок уже в дорозі
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B6661] sm:text-base">
            Оформлюєш замовлення, отримуєш доступ до студії — і далі все займає лічені хвилини.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {PROCESS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex items-start gap-4 rounded-3xl border border-[#1D3A34]/10 bg-[#FCF9F5] p-5 shadow-sm md:flex-col md:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1D3A34] text-[#F6DFB8]">
                  <Icon className="h-5 w-5" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#D4476A]">
                      Крок {item.step}
                    </span>
                    <span className="text-xs text-[#5B6661]">· {item.time}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-[#1D3A34]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5B6661]">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Delivery Assurance Card */}
        <div className="mt-6 overflow-hidden rounded-[2rem] bg-[#1D3A34] p-6 text-[#FCF9F5] shadow-xl sm:mt-8 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F6DFB8]/15 text-[#F6DFB8]">
                <CalendarClock className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F6DFB8]">
                  Встигаємо до 8 березня
                </p>
                <h3 className="m8-display mt-1 text-2xl font-bold leading-snug text-[#FCF9F5] sm:text-3xl">
                  Оформлюй заздалегідь — щоб листівка була у тебе вчасно
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#FCF9F5]/80">
                  Одразу після того, як ти затвердиш пісню й дизайн у студії, ми передаємо
                  листівку в друк і відправляємо найближчим рейсом «Нової пошти» (1–2 дні по
                  Україні).
                </p>
              </div>
            </div>

            <button
              id="m8-delivery-cta"
              type="button"
              onClick={() => openOrderDialog("march8-delivery-banner", "Встигнути до 8 березня")}
              className="inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[#F6DFB8] px-7 py-3.5 text-sm font-extrabold text-[#1D3A34] shadow-md transition-all hover:bg-[#fae9cb] active:scale-[0.98]"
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
