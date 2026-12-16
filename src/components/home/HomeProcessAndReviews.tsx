import {
  MessageCircleHeart,
  MessageSquareHeart,
  Music,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Star,
} from "lucide-react";
import { HOME_REVIEWS } from "@/data/homeData";

const PROCESS_STEPS = [
  {
    step: "01",
    icon: MessageCircleHeart,
    time: "1 хвилина",
    title: "Ділишся теплими деталями",
    text: "У простому чаті Листосик питає про людину, привід і важливі спогади. Жодних складних форм і вміння писати вірші.",
  },
  {
    step: "02",
    icon: Music,
    time: "2 хвилини",
    title: "Обираєш пісню та дизайн",
    text: "Слухаєш готові варіанти пісні в обраному стилі й голосі. Додаєш власне фото або генеруєш ілюстрацію.",
  },
  {
    step: "03",
    icon: PackageCheck,
    time: "1–2 дні",
    title: "Друк і доставка Новою поштою",
    text: "Ми виготовляємо листівку в обраному форматі та відправляємо по Україні, щоб подарунок приїхав вчасно.",
  },
];

const TRUST_PILLARS = [
  {
    icon: RefreshCw,
    title: "Перегенерації без доплат",
    text: "Слухаєш кілька варіантів і змінюєш стиль або голос, поки не відчуєш «це воно!».",
  },
  {
    icon: ShieldCheck,
    title: "100% гарантія повернення",
    text: "Якщо раптом відчуєш, що пісня не «твоя» — повернемо гроші без зайвих питань.",
  },
  {
    icon: MessageSquareHeart,
    title: "Жива підтримка в Telegram",
    text: "Ми поруч на кожному кроці: допоможемо докрутити слова, фото або термінову відправку.",
  },
];

export function HomeProcessAndReviews() {
  return (
    <>
      {/* How It Works */}
      <section id="how-it-works" className="scroll-mt-14 bg-[#F3ECE7] py-12 sm:py-20 home-grain">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl sm:mb-12">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C93B6B]">
              Усе просто — навіть з телефона
            </p>
            <h2 className="home-display text-3xl font-bold leading-[1.08] text-[#241734] sm:text-5xl">
              3 хвилини в студії — і подарунок уже в дорозі
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5469] sm:text-base">
              Оформлюєш замовлення, отримуєш доступ до студії — і далі все займає лічені хвилини.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="flex items-start gap-4 rounded-3xl border border-[#241734]/10 bg-[#FAF7F4] p-5 shadow-sm md:flex-col md:p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#241734] text-[#F2C9B6]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#C93B6B]">
                        Крок {item.step}
                      </span>
                      <span className="text-xs text-[#5E5469]">· {item.time}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-[#241734]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5E5469]">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews & Trust */}
      <section className="bg-[#FAF7F4] py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C93B6B]">
                <Star className="h-3.5 w-3.5 fill-current" />
                <span>500+ подарованих пісень</span>
              </div>
              <h2 className="home-display text-3xl font-bold leading-[1.08] text-[#241734] sm:text-5xl">
                Справжні повідомлення після вручення
              </h2>
            </div>
            <p className="text-sm text-[#5E5469] sm:max-w-xs sm:text-right">
              Гортай реальні скріншоти відгуків — так реагують люди, які вперше чують свою пісню.
            </p>
          </div>

          <div className="home-no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
            {HOME_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-[#241734]/10 bg-white p-4 shadow-sm sm:w-[330px]"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#241734]">{review.author}</span>
                    <span className="rounded-full bg-[#F3ECE7] px-2.5 py-1 text-[11px] font-semibold text-[#5E5469]">
                      {review.tag}
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-[#241734]/10 bg-[#FAF7F4]">
                    <img
                      src={review.imagePath}
                      alt={`Відгук клієнта ${review.author}`}
                      loading="lazy"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </div>
                <p className="mt-3 text-xs font-semibold leading-snug text-[#241734]/85">
                  {review.highlight}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-2 text-xs text-[#5E5469] sm:hidden">Гортай відгуки вбік →</p>

          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#241734]/10 pt-10 md:grid-cols-3 md:gap-6">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#241734]/10 bg-white p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#241734]/10 text-[#241734]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#241734]">{pillar.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5E5469]">{pillar.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
