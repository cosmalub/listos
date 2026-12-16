import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { occasions } from "@/data/occasionData";

export function HomeOccasionsStrip() {
  return (
    <section id="occasions" className="scroll-mt-14 bg-[#FAF7F4] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col gap-3 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C93B6B]">
              На будь-яку важливу мить
            </p>
            <h2 className="home-display text-3xl font-bold leading-[1.08] text-[#241734] sm:text-5xl">
              Приводи, коли слів стає замало
            </h2>
          </div>

          <Link
            to="/new-year"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#133128] px-4 py-2 text-xs font-bold text-[#E8D2A6] shadow-sm transition-transform hover:-translate-y-0.5 sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Спецсторінка: Різдво та Новий рік</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Compact horizontal snap carousel on mobile; 4-col grid on desktop */}
        <div className="home-no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-5">
          {occasions.map((occasion) => {
            const href =
              occasion.slug === "novyi-rik" ? "/new-year" : `/povody/${occasion.slug}`;
            return (
              <Link
                key={occasion.slug}
                to={href}
                className="group flex w-[62vw] max-w-[220px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#241734]/10 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#C93B6B]/35 hover:shadow-md md:w-auto md:max-w-none"
              >
                <div>
                  <div className="mb-3 flex h-24 items-center justify-center rounded-xl bg-[#FAF7F4] p-3 transition-transform duration-300 group-hover:scale-[1.03]">
                    {occasion.image ? (
                      <img
                        src={occasion.image}
                        alt={occasion.title}
                        loading="lazy"
                        className="max-h-full w-auto object-contain mix-blend-multiply"
                      />
                    ) : (
                      <occasion.icon className="h-8 w-8 text-[#C93B6B]" />
                    )}
                  </div>
                  <h3 className="text-sm font-bold leading-snug text-[#241734] sm:text-[15px]">
                    {occasion.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5E5469]">
                    {occasion.shortDescription}
                  </p>
                </div>

                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#C93B6B]">
                  <span>Детальніше</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <p className="mt-2 text-xs text-[#5E5469] md:hidden">Гортай приводи вбік →</p>
      </div>
    </section>
  );
}
