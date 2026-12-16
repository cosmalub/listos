import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Pause, Play, ShieldCheck, Truck, Volume2 } from "lucide-react";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

interface NewYearHeroProps {
  onWatchCasesClick: () => void;
}

export function NewYearHero({ onWatchCasesClick }: NewYearHeroProps) {
  const { openOrderDialog } = useOrderDialog();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => setIsPlaying(false));
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#133128] text-[#FAF7F2] ny-grain">
      {/* Subtle warm candlelight radial glow — no grid/mesh clichés */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full opacity-25 blur-3xl sm:h-[420px] sm:w-[420px]"
        style={{ background: "radial-gradient(circle, #D8A956 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #B8293D 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <audio ref={audioRef} src="/audio/grandma-thanks.mp3" preload="none" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pb-16 sm:pt-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Copy & Primary Conversion Column */}
          <div className="order-1 lg:col-span-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#E8D2A6] sm:mb-4">
              Особистий подарунок на Різдво та Новий рік
            </p>

            <h1 className="ny-display mb-3.5 text-[2.45rem] font-bold leading-[1.03] text-[#FAF7F2] sm:mb-5 sm:text-5xl lg:text-[3.75rem]">
              Подарунок під ялинку, від якого{" "}
              <em className="font-semibold italic text-[#E8D2A6]">замовкають за столом</em>
            </h1>

            <p className="mb-6 max-w-xl text-[15px] leading-relaxed text-[#FAF7F2]/85 sm:mb-8 sm:text-lg">
              Персональна пісня про ваш рік, імена й теплі спогади — у справжній фізичній листівці.
              Створюєш за 3 хвилини, доставляємо Новою поштою за 1–2 дні.
            </p>

            {/* Desktop CTAs */}
            <div className="hidden sm:block">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  id="ny-hero-cta-desktop"
                  type="button"
                  onClick={() => openOrderDialog("new-year-hero", "Створити новорічну листівку")}
                  className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B8293D] px-6 text-sm font-bold text-white shadow-lg shadow-black/25 transition-all hover:-translate-y-0.5 hover:bg-[#9C1F31] active:scale-[0.98] xl:px-7 xl:text-base"
                >
                  <span>Створити новорічну листівку</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>

                <button
                  id="ny-hero-watch-cases-desktop"
                  type="button"
                  onClick={onWatchCasesClick}
                  className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#FAF7F2]/25 bg-[#FAF7F2]/10 px-5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/15"
                >
                  <Play className="h-4 w-4 shrink-0 fill-current text-[#E8D2A6]" />
                  <span>Дивитись відеореакції</span>
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#FAF7F2]/75">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#E8D2A6]" />
                  Від 249 грн · все включено
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#E8D2A6]" />
                  Нова пошта 1–2 дні
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#E8D2A6]" />
                  100% гарантія повернення
                </span>
              </div>
            </div>
          </div>

          {/* Visual + Interactive Audio Demo Card */}
          <div className="order-2 lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#E8D2A6]/20 bg-[#0D231C] shadow-2xl shadow-black/40">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/new-year/hero-postcard.jpg"
                  alt="Фізична новорічна музична листівка Листосик у руках біля ялинки"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
                {/* Soft bottom vignette for clean audio dock contrast */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D231C] via-[#0D231C]/65 to-transparent"
                  aria-hidden="true"
                />

                {/* Top corner tactile price anchor */}
                <div className="absolute left-3.5 top-3.5 rounded-full bg-[#0D231C]/85 px-3 py-1.5 text-xs font-semibold text-[#E8D2A6] backdrop-blur-md border border-[#E8D2A6]/25">
                  З QR-кодом — 249 грн · З кнопкою Play — 899 грн
                </div>
              </div>

              {/* Embedded Instant Song Preview Bar */}
              <div className="flex items-center gap-3.5 bg-[#0D231C] px-4 py-3.5 sm:px-5 sm:py-4">
                <button
                  id="ny-hero-audio-toggle"
                  type="button"
                  onClick={toggleAudio}
                  aria-label={isPlaying ? "Поставити приклад пісні на паузу" : "Послухати приклад пісні"}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8D2A6] text-[#133128] shadow-md transition-transform hover:scale-105 active:scale-95"
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-bold text-[#FAF7F2]">
                      Послухай, як звучить жива пісня
                    </p>
                    <div className="flex items-end gap-0.5 h-3.5 shrink-0" aria-hidden="true">
                      <span
                        className={`w-0.5 rounded-full bg-[#E8D2A6] ${isPlaying ? "ny-eq-bar h-3.5" : "h-1.5 opacity-50"}`}
                      />
                      <span
                        className={`w-0.5 rounded-full bg-[#E8D2A6] ${isPlaying ? "ny-eq-bar ny-eq-bar-2 h-3.5" : "h-2.5 opacity-50"}`}
                      />
                      <span
                        className={`w-0.5 rounded-full bg-[#E8D2A6] ${isPlaying ? "ny-eq-bar ny-eq-bar-3 h-3.5" : "h-2 opacity-50"}`}
                      />
                      <span
                        className={`w-0.5 rounded-full bg-[#E8D2A6] ${isPlaying ? "ny-eq-bar ny-eq-bar-4 h-3.5" : "h-1 opacity-50"}`}
                      />
                    </div>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#FAF7F2]/15">
                    <div
                      className="h-full rounded-full bg-[#E8D2A6] transition-all duration-150"
                      style={{ width: `${Math.max(progress, isPlaying ? 4 : 0)}%` }}
                    />
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#FAF7F2]/65">
                    <Volume2 className="h-3 w-3 shrink-0 text-[#E8D2A6]" />
                    <span>Приклад вокалу українською · саме так звучатиме твоя історія</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Primary CTA — thumb-reachable right under the visual */}
          <div className="order-3 sm:hidden">
            <button
              id="ny-hero-cta-mobile"
              type="button"
              onClick={() => openOrderDialog("new-year-hero", "Створити новорічну листівку")}
              className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#B8293D] px-6 text-base font-bold text-white shadow-lg shadow-black/25 transition-all active:scale-[0.98]"
            >
              <span>Створити листівку · від 249 грн</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              id="ny-hero-watch-cases-mobile"
              type="button"
              onClick={onWatchCasesClick}
              className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#FAF7F2]/25 bg-[#FAF7F2]/10 text-sm font-semibold text-[#FAF7F2] active:scale-[0.99]"
            >
              <Play className="h-4 w-4 fill-current text-[#E8D2A6]" />
              <span>Дивитись відеореакції клієнтів</span>
            </button>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#FAF7F2]/15 pt-4 text-center text-[11px] font-medium text-[#FAF7F2]/80">
              <div className="flex flex-col items-center gap-1">
                <span className="text-sm font-extrabold text-[#E8D2A6]">500+</span>
                <span>живих емоцій</span>
              </div>
              <div className="flex flex-col items-center gap-1 border-x border-[#FAF7F2]/15">
                <span className="text-sm font-extrabold text-[#E8D2A6]">1–2 дні</span>
                <span>Нова пошта</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-sm font-extrabold text-[#E8D2A6]">100%</span>
                <span>гарантія</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
