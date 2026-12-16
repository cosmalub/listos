import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Pause, Play, QrCode, ShieldCheck, Truck, Volume2 } from "lucide-react";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import type { NewYearProductFormat } from "@/pages/NewYearLanding";
import postcardScanImg from "@/assets/postcard-scan.png";

interface NewYearHeroProps {
  selectedFormat: NewYearProductFormat;
  onSelectFormat: (format: NewYearProductFormat) => void;
  onWatchCasesClick: () => void;
}

const NY_HERO_FORMATS: Record<
  NewYearProductFormat,
  {
    image: string;
    imageAlt: string;
    caption: string;
    ctaLabel: string;
    orderSource: string;
  }
> = {
  sound: {
    image: "/new-year/hero-postcard.jpg",
    imageAlt: "Фізична новорічна звукова листівка-книжка Листосик у руках біля ялинки",
    caption: "Складана книжка з кнопкою Play на папері — грає без телефона",
    ctaLabel: "Створити звукову · 899 грн",
    orderSource: "new-year-hero-sound",
  },
  qr: {
    image: postcardScanImg,
    imageAlt: "Класична паперова листівка Листосик формату A6 із QR-кодом",
    caption: "Паперова картка A6 — наводиш камеру на QR і слухаєш пісню",
    ctaLabel: "Створити з QR · 249 грн",
    orderSource: "new-year-hero-qr",
  },
};

export function NewYearHero({
  selectedFormat,
  onSelectFormat,
  onWatchCasesClick,
}: NewYearHeroProps) {
  const { openOrderDialog } = useOrderDialog();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const activeFormat = NY_HERO_FORMATS[selectedFormat];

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

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-8 pt-3.5 sm:px-6 sm:pb-16 sm:pt-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-4 sm:gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Copy & Primary Conversion Column */}
          <div className="order-1 lg:col-span-6">
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-[#E8D2A6] sm:mb-4 sm:text-xs sm:tracking-[0.18em]">
              Особистий подарунок на Різдво та Новий&nbsp;рік
            </p>

            <h1 className="ny-display mb-2 text-[2rem] font-bold leading-[1.03] text-[#FAF7F2] sm:mb-5 sm:text-5xl lg:text-[3.75rem]">
              Подарунок під ялинку, від якого{" "}
              <em className="font-semibold italic text-[#E8D2A6]">замовкають за столом</em>
            </h1>

            <p className="mb-0 max-w-xl text-[13.5px] leading-snug text-[#FAF7F2]/85 sm:mb-8 sm:text-lg sm:leading-relaxed">
              Персональна пісня про ваш рік, імена й теплі спогади — у справжній фізичній листівці з
              QR-кодом або звуковою кнопкою Play. Створення за 3 хвилини, доставка Новою поштою
              1–2 дні.
            </p>

            {/* Desktop CTAs */}
            <div className="hidden sm:block">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  id="ny-hero-cta-desktop"
                  type="button"
                  onClick={() => openOrderDialog(activeFormat.orderSource, activeFormat.ctaLabel)}
                  className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B8293D] px-6 text-sm font-bold text-white shadow-lg shadow-black/25 transition-all hover:-translate-y-0.5 hover:bg-[#9C1F31] active:scale-[0.98] xl:px-7 xl:text-base"
                >
                  <span>{activeFormat.ctaLabel}</span>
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
                  Обидва формати — паперові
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

          {/* Visual + Dual Format Switcher + Interactive Audio Demo Card */}
          <div className="order-2 lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#E8D2A6]/20 bg-[#0D231C] shadow-2xl shadow-black/40">
              {/* Interactive Dual-Format Switcher Bar */}
              <div
                role="tablist"
                aria-label="Переглянути формат листівки"
                className="grid grid-cols-2 gap-1.5 border-b border-[#FAF7F2]/10 bg-[#091A14] p-2"
              >
                <button
                  id="ny-hero-tab-sound"
                  type="button"
                  role="tab"
                  aria-selected={selectedFormat === "sound"}
                  onClick={() => onSelectFormat("sound")}
                  className={`flex flex-col items-center justify-center rounded-2xl px-2.5 py-2 transition-all sm:flex-row sm:gap-1.5 sm:py-2.5 ${
                    selectedFormat === "sound"
                      ? "bg-[#FAF7F2] text-[#133128] shadow-sm"
                      : "text-[#FAF7F2]/75 hover:bg-white/5 hover:text-[#FAF7F2]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap sm:text-sm">
                    <Volume2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        selectedFormat === "sound" ? "text-[#B8293D]" : "text-[#E8D2A6]"
                      }`}
                    />
                    <span>Звукова книжка</span>
                  </span>
                  <span
                    className={`text-[11px] font-extrabold whitespace-nowrap sm:text-xs ${
                      selectedFormat === "sound" ? "text-[#B8293D]" : "text-[#E8D2A6]"
                    }`}
                  >
                    899 грн
                  </span>
                </button>

                <button
                  id="ny-hero-tab-qr"
                  type="button"
                  role="tab"
                  aria-selected={selectedFormat === "qr"}
                  onClick={() => onSelectFormat("qr")}
                  className={`flex flex-col items-center justify-center rounded-2xl px-2.5 py-2 transition-all sm:flex-row sm:gap-1.5 sm:py-2.5 ${
                    selectedFormat === "qr"
                      ? "bg-[#FAF7F2] text-[#133128] shadow-sm"
                      : "text-[#FAF7F2]/75 hover:bg-white/5 hover:text-[#FAF7F2]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap sm:text-sm">
                    <QrCode
                      className={`h-3.5 w-3.5 shrink-0 ${
                        selectedFormat === "qr" ? "text-[#B8293D]" : "text-[#E8D2A6]"
                      }`}
                    />
                    <span>Паперова з QR</span>
                  </span>
                  <span
                    className={`text-[11px] font-extrabold whitespace-nowrap sm:text-xs ${
                      selectedFormat === "qr" ? "text-[#B8293D]" : "text-[#E8D2A6]"
                    }`}
                  >
                    249 грн
                  </span>
                </button>
              </div>

              {/* Active Physical Product Photo */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D231C] sm:aspect-[4/3]">
                <img
                  key={selectedFormat}
                  src={activeFormat.image}
                  alt={activeFormat.imageAlt}
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                />
              </div>

              {/* Clean Full Caption Strip */}
              <div className="flex items-center gap-2 border-t border-[#FAF7F2]/10 bg-[#102A22] px-4 py-2 text-xs font-medium leading-snug text-[#FAF7F2]/90 sm:px-5 sm:py-2.5">
                {selectedFormat === "sound" ? (
                  <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#E8D2A6]" />
                ) : (
                  <QrCode className="h-3.5 w-3.5 shrink-0 text-[#E8D2A6]" />
                )}
                <span>{activeFormat.caption}</span>
              </div>

              {/* Embedded Instant Song Preview Bar */}
              <div className="flex items-center gap-3 border-t border-[#FAF7F2]/10 bg-[#0D231C] px-4 py-2.5 sm:gap-3.5 sm:px-5 sm:py-4">
                <button
                  id="ny-hero-audio-toggle"
                  type="button"
                  onClick={toggleAudio}
                  aria-label={isPlaying ? "Поставити приклад пісні на паузу" : "Послухати приклад пісні"}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8D2A6] text-[#133128] shadow-md transition-transform hover:scale-105 active:scale-95 sm:h-11 sm:w-11"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current sm:h-5 sm:w-5" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13px] font-bold text-[#FAF7F2] sm:text-sm">
                      Послухай приклад пісні
                    </p>
                    <div className="flex h-3.5 shrink-0 items-end gap-0.5" aria-hidden="true">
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
                  <p className="mt-1 text-[11px] leading-snug text-[#FAF7F2]/65">
                    Приклад вокалу українською · для обох форматів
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
              onClick={() => openOrderDialog(activeFormat.orderSource, activeFormat.ctaLabel)}
              className="flex h-13 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B8293D] px-5 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-black/25 transition-all active:scale-[0.98]"
            >
              <span>{activeFormat.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>

            <button
              id="ny-hero-watch-cases-mobile"
              type="button"
              onClick={onWatchCasesClick}
              className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#FAF7F2]/25 bg-[#FAF7F2]/10 text-sm font-semibold text-[#FAF7F2] active:scale-[0.99]"
            >
              <Play className="h-4 w-4 fill-current text-[#E8D2A6]" />
              <span>Дивитись відеореакції клієнтів</span>
            </button>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#FAF7F2]/15 pt-3.5 text-center text-[11px] font-medium text-[#FAF7F2]/80">
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-sm font-extrabold text-[#E8D2A6]">500+</span>
                <span>живих емоцій</span>
              </div>
              <div className="flex flex-col items-center gap-0.5 border-x border-[#FAF7F2]/15">
                <span className="text-sm font-extrabold text-[#E8D2A6]">1–2 дні</span>
                <span>Нова пошта</span>
              </div>
              <div className="flex flex-col items-center gap-0.5">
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
