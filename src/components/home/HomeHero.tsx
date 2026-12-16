import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Pause, Play, ShieldCheck, Truck, Volume2 } from "lucide-react";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import soundPostcardButtonImg from "@/assets/sound-postcard-button.jpg";

interface HomeHeroProps {
  onListenExamplesClick: () => void;
}

export function HomeHero({ onListenExamplesClick }: HomeHeroProps) {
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
    <section className="relative overflow-hidden bg-[#241734] text-[#FAF7F4] home-grain">
      {/* Soft warm glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full opacity-25 blur-3xl sm:h-[440px] sm:w-[440px]"
        style={{ background: "radial-gradient(circle, #F2C9B6 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #C93B6B 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <audio ref={audioRef} src="/audio/grandma-thanks.mp3" preload="none" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-6 sm:pb-16 sm:pt-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Copy & Primary Conversion Column */}
          <div className="order-1 lg:col-span-6">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2C9B6] sm:mb-4 sm:text-xs">
              Персональна пісня + паперова листівка
            </p>

            <h1 className="home-display mb-2.5 text-[2.2rem] font-bold leading-[1.02] text-[#FAF7F4] sm:mb-5 sm:text-5xl lg:text-[3.75rem]">
              Перетвори почуття на пісню, яку{" "}
              <em className="font-semibold italic text-[#F2C9B6]">можна тримати в руках</em>
            </h1>

            <p className="mb-1 max-w-xl text-sm leading-relaxed text-[#FAF7F4]/85 sm:mb-8 sm:text-lg">
              Твоя історія, імена й теплі спогади стають живою піснею — у паперовій листівці з
              QR-кодом або звуковою кнопкою Play. Створення займає 3 хвилини, доставка Новою поштою
              1–2 дні.
            </p>

            {/* Desktop CTAs */}
            <div className="hidden sm:block">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  id="home-hero-cta-desktop"
                  type="button"
                  onClick={() => openOrderDialog("home-hero", "Створити листівку")}
                  className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C93B6B] px-6 text-sm font-bold text-white shadow-lg shadow-black/25 transition-all hover:-translate-y-0.5 hover:bg-[#AD2D58] active:scale-[0.98] xl:px-7 xl:text-base"
                >
                  <span>Створити листівку</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>

                <button
                  id="home-hero-examples-desktop"
                  type="button"
                  onClick={onListenExamplesClick}
                  className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#FAF7F4]/25 bg-[#FAF7F4]/10 px-5 text-sm font-semibold text-[#FAF7F4] transition-colors hover:bg-[#FAF7F4]/15"
                >
                  <Play className="h-4 w-4 shrink-0 fill-current text-[#F2C9B6]" />
                  <span>Послухати приклади пісень</span>
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#FAF7F4]/75">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#F2C9B6]" />
                  Від 249 грн · все включено
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#F2C9B6]" />
                  Нова пошта 1–2 дні
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#F2C9B6]" />
                  100% гарантія повернення
                </span>
              </div>
            </div>
          </div>

          {/* Visual + Interactive Audio Demo Card */}
          <div className="order-2 lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#F2C9B6]/20 bg-[#180E25] shadow-2xl shadow-black/40">
              <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[4/3]">
                <img
                  src={soundPostcardButtonImg}
                  alt="Фізична музична листівка Листосик зі звуковою кнопкою Play на папері"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#180E25] via-[#180E25]/65 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute left-3.5 top-3.5 rounded-full border border-[#F2C9B6]/25 bg-[#180E25]/85 px-3 py-1.5 text-xs font-semibold text-[#F2C9B6] backdrop-blur-md">
                  З QR-кодом — 249 грн · З кнопкою Play — 899 грн
                </div>
              </div>

              {/* Embedded Instant Song Preview Bar */}
              <div className="flex items-center gap-3.5 bg-[#180E25] px-4 py-3.5 sm:px-5 sm:py-4">
                <button
                  id="home-hero-audio-toggle"
                  type="button"
                  onClick={toggleAudio}
                  aria-label={isPlaying ? "Поставити приклад пісні на паузу" : "Послухати приклад пісні"}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2C9B6] text-[#241734] shadow-md transition-transform hover:scale-105 active:scale-95"
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-bold text-[#FAF7F4]">
                      Послухай, як звучить жива пісня
                    </p>
                    <div className="flex h-3.5 shrink-0 items-end gap-0.5" aria-hidden="true">
                      <span
                        className={`w-0.5 rounded-full bg-[#F2C9B6] ${isPlaying ? "home-eq-bar h-3.5" : "h-1.5 opacity-50"}`}
                      />
                      <span
                        className={`w-0.5 rounded-full bg-[#F2C9B6] ${isPlaying ? "home-eq-bar home-eq-bar-2 h-3.5" : "h-2.5 opacity-50"}`}
                      />
                      <span
                        className={`w-0.5 rounded-full bg-[#F2C9B6] ${isPlaying ? "home-eq-bar home-eq-bar-3 h-3.5" : "h-2 opacity-50"}`}
                      />
                      <span
                        className={`w-0.5 rounded-full bg-[#F2C9B6] ${isPlaying ? "home-eq-bar home-eq-bar-4 h-3.5" : "h-1 opacity-50"}`}
                      />
                    </div>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#FAF7F4]/15">
                    <div
                      className="h-full rounded-full bg-[#F2C9B6] transition-all duration-150"
                      style={{ width: `${Math.max(progress, isPlaying ? 4 : 0)}%` }}
                    />
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#FAF7F4]/65">
                    <Volume2 className="h-3 w-3 shrink-0 text-[#F2C9B6]" />
                    <span>Реальний трек «Для тебе, бабусю» · саме так звучатиме твоя історія</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Primary CTA — thumb-reachable right under the visual */}
          <div className="order-3 sm:hidden">
            <button
              id="home-hero-cta-mobile"
              type="button"
              onClick={() => openOrderDialog("home-hero", "Створити листівку")}
              className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#C93B6B] px-6 text-base font-bold text-white shadow-lg shadow-black/25 transition-all active:scale-[0.98]"
            >
              <span>Створити листівку · від 249 грн</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              id="home-hero-examples-mobile"
              type="button"
              onClick={onListenExamplesClick}
              className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#FAF7F4]/25 bg-[#FAF7F4]/10 text-sm font-semibold text-[#FAF7F4] active:scale-[0.99]"
            >
              <Play className="h-4 w-4 fill-current text-[#F2C9B6]" />
              <span>Послухати реальні приклади пісень</span>
            </button>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#FAF7F4]/15 pt-4 text-center text-[11px] font-medium text-[#FAF7F4]/80">
              <div className="flex flex-col items-center gap-1">
                <span className="text-sm font-extrabold text-[#F2C9B6]">500+</span>
                <span>подарованих пісень</span>
              </div>
              <div className="flex flex-col items-center gap-1 border-x border-[#FAF7F4]/15">
                <span className="text-sm font-extrabold text-[#F2C9B6]">1–2 дні</span>
                <span>Нова пошта</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-sm font-extrabold text-[#F2C9B6]">100%</span>
                <span>гарантія</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
