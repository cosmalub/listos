import { MessageSquareHeart, RefreshCw, ShieldCheck, Star } from "lucide-react";
import { VALENTINE_REVIEWS } from "@/data/valentineData";

const TRUST_PILLARS = [
  {
    icon: RefreshCw,
    title: "Перегенерації без доплат",
    text: "Слухаєш кілька варіантів і змінюєш стиль або голос, поки пісня не зазвучить саме «по-вашому».",
  },
  {
    icon: ShieldCheck,
    title: "100% гарантія повернення",
    text: "Якщо раптом відчуєш, що пісня не підійшла — повернемо кошти без зайвих запитань.",
  },
  {
    icon: MessageSquareHeart,
    title: "Жива підтримка в Telegram",
    text: "Допоможемо на кожному кроці: докрутити текст, підібрати фото або встигнути з доставкою.",
  },
];

export function ValentineReviewsAndTrust() {
  return (
    <section className="bg-[#FDF8F6] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C8284B]">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>500+ подарованих пісень</span>
            </div>
            <h2 className="val-display text-3xl font-bold leading-[1.08] text-[#3B1020] sm:text-5xl">
              Справжні повідомлення після вручення
            </h2>
          </div>
          <p className="text-sm text-[#694F58] sm:max-w-xs sm:text-right">
            Гортай реальні скріншоти відгуків — так реагують, коли вперше чують пісню про себе.
          </p>
        </div>

        <div className="val-no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
          {VALENTINE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-[#3B1020]/10 bg-white p-4 shadow-sm sm:w-[330px]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#3B1020]">{review.author}</span>
                  <span className="rounded-full bg-[#F6EBE8] px-2.5 py-1 text-[11px] font-semibold text-[#694F58]">
                    {review.tag}
                  </span>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#3B1020]/10 bg-[#FDF8F6]">
                  <img
                    src={review.imagePath}
                    alt={`Відгук клієнта ${review.author}`}
                    loading="lazy"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
              <p className="mt-3 text-xs font-semibold leading-snug text-[#3B1020]/85">
                {review.highlight}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-2 text-xs text-[#694F58] sm:hidden">Гортай відгуки вбік →</p>

        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#3B1020]/10 pt-10 md:grid-cols-3 md:gap-6">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-3.5 rounded-2xl border border-[#3B1020]/10 bg-white p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B1020]/10 text-[#3B1020]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#3B1020]">{pillar.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#694F58]">{pillar.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
