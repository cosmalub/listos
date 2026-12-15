import { useEffect, useRef, useState } from "react";
import { Play, Pause, ShieldCheck, Clock, Sparkles, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import newYearSoundImg from "@/assets/newyear-sound-postcard.jpg";

export const MEDIA_PLAY_EVENT = "listos-holiday-media-play";

export function HolidayHero() {
  const { openOrderDialog } = useOrderDialog();
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const handleOtherMedia = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail !== "hero-audio" && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlayingDemo(false);
      }
    };
    window.addEventListener(MEDIA_PLAY_EVENT, handleOtherMedia);
    return () => {
      window.removeEventListener(MEDIA_PLAY_EVENT, handleOtherMedia);
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  const toggleDemo = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlayingDemo) {
      el.pause();
      setIsPlayingDemo(false);
    } else {
      window.dispatchEvent(new CustomEvent(MEDIA_PLAY_EVENT, { detail: "hero-audio" }));
      el.play()
        .then(() => setIsPlayingDemo(true))
        .catch(() => setIsPlayingDemo(false));
    }
  };

  const scrollToFormats = () => {
    const el = document.querySelector("#formats");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCases = () => {
    const el = document.querySelector("#video-cases");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-[#FCF9F4] font-holiday-sans pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20">
      {/* Subtle warm candlelight radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[420px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(226, 190, 134, 0.32) 0%, rgba(252, 249, 244, 0) 70%)",
        }}
      />

      <audio
        ref={audioRef}
        src="/audio/grandma-thanks.mp3"
        preload="none"
        onEnded={() => setIsPlayingDemo(false)}
        onPause={() => setIsPlayingDemo(false)}
      />

      <div className="container relative z-10 mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-4 sm:space-y-5">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#9E2A2B]">
              Різдво та Новий рік 2026–2027
            </p>

            <h1 className="font-holiday-serif text-[32px] sm:text-5xl lg:text-[54px] font-bold text-[#142921] leading-[1.08] tracking-[-0.02em]">
              Подаруй листівку, що співає про близьку людину
            </h1>

            <p className="text-[15px] sm:text-lg text-[#44544C] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Твої спогади й теплі слова стають справжньою піснею у фізичній листівці —{" "}
              <span className="font-semibold text-[#142921]">зі звуковою кнопкою прямо на папері</span>{" "}
              або з QR-кодом. Готова за 3 хвилини з телефона.
            </p>

            {/* Mobile-First Hero Image (Visible right inside first fold on phones!) */}
            <div className="lg:hidden pt-1">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_18px_40px_-14px_rgba(20,41,33,0.22)] border border-[#E6DAC8] bg-[#F4ECE0]">
                <img
                  src={newYearSoundImg}
                  alt="Новорічна складана звукова листівка з кнопкою Play у руках біля ялинки"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#142921]/75 via-[#142921]/25 to-transparent" />
                <button
                  type="button"
                  onClick={toggleDemo}
                  className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-3 rounded-2xl bg-[#FCF9F4]/95 hover:bg-white backdrop-blur-md px-4 py-2.5 text-[#142921] shadow-lg transition-all active:scale-[0.98]"
                >
                  <div className="flex items-center gap-3 text-left">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#9E2A2B] text-white shadow-sm">
                      {isPlayingDemo ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </span>
                    <div>
                      <span className="block text-xs font-extrabold text-[#142921]">
                        {isPlayingDemo ? "Грає приклад пісні..." : "Послухай, як звучить пісня"}
                      </span>
                      <span className="block text-[11px] text-[#5B6B63]">
                        Приклад привітання • 1 натискання
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E2A2B] shrink-0">
                    {isPlayingDemo ? "Пауза" : "Слухати"}
                  </span>
                </button>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1 sm:pt-2 justify-center lg:justify-start">
              <Button
                onClick={scrollToFormats}
                className="w-full sm:w-auto bg-[#9E2A2B] hover:bg-[#842022] text-white rounded-full px-7 h-14 text-base font-bold shadow-[0_10px_24px_-6px_rgba(158,42,43,0.48)] transition-all active:scale-[0.98]"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Створити новорічну листівку
              </Button>
              <Button
                variant="outline"
                onClick={scrollToCases}
                className="w-full sm:w-auto border-[#142921]/20 bg-white/80 hover:bg-[#F3ECE0] text-[#142921] rounded-full px-6 h-14 text-sm sm:text-base font-semibold"
              >
                Дивитись відео-реакції
                <ChevronDown className="w-4 h-4 ml-1.5" />
              </Button>
            </div>

            {/* Quick Trust Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm text-[#4A5B53] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#9E2A2B]" />
                Від 249 грн • 1–2 дні НП
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1E5641]" />
                100% повернення, якщо не зайде
              </span>
              <button
                type="button"
                onClick={() => openOrderDialog("ny-hero-quick-order", "Оформити замовлення")}
                className="underline underline-offset-4 text-[#142921] font-semibold hover:text-[#9E2A2B] hidden sm:inline"
              >
                Швидке замовлення
              </button>
            </div>
          </div>

          {/* Desktop Hero Visual */}
          <div className="hidden lg:block lg:col-span-6">
            <div className="relative rounded-[2rem] overflow-hidden shadow-[0_24px_60px_-18px_rgba(20,41,33,0.28)] border border-[#E6DAC8] bg-[#F4ECE0]">
              <img
                src={newYearSoundImg}
                alt="Новорічна складана звукова листівка з кнопкою Play у руках біля ялинки"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#142921]/75 via-[#142921]/20 to-transparent" />
              <button
                type="button"
                onClick={toggleDemo}
                className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 rounded-2xl bg-[#FCF9F4]/95 hover:bg-white backdrop-blur-md px-5 py-3.5 text-[#142921] shadow-xl transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#9E2A2B] text-white shadow-md">
                    {isPlayingDemo ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </span>
                  <div>
                    <span className="block text-sm font-extrabold text-[#142921]">
                      {isPlayingDemo ? "Зараз грає приклад персональної пісні..." : "Послухай, як звучить пісня з листівки"}
                    </span>
                    <span className="block text-xs text-[#5B6B63]">
                      Реальний трек, створений у студії Листосика
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#9E2A2B] shrink-0">
                  {isPlayingDemo ? "Пауза" : "Слухати"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
