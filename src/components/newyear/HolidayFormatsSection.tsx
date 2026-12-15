import { useEffect, useRef, useState } from "react";
import { Check, Play, Pause, QrCode, Smartphone, Volume2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import newYearSoundImg from "@/assets/newyear-sound-postcard.jpg";
import newYearQrImg from "@/assets/newyear-qr-postcard.jpg";
import { MEDIA_PLAY_EVENT } from "./HolidayHero";

export function HolidayFormatsSection() {
  const { openOrderDialog } = useOrderDialog();
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const demoAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const handleOtherMedia = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail !== "format-audio" && demoAudioRef.current && !demoAudioRef.current.paused) {
        demoAudioRef.current.pause();
        setIsPlayingDemo(false);
      }
    };
    window.addEventListener(MEDIA_PLAY_EVENT, handleOtherMedia);
    return () => {
      window.removeEventListener(MEDIA_PLAY_EVENT, handleOtherMedia);
      if (demoAudioRef.current) demoAudioRef.current.pause();
    };
  }, []);

  const toggleDemoAudio = () => {
    const el = demoAudioRef.current;
    if (!el) return;
    if (isPlayingDemo) {
      el.pause();
      setIsPlayingDemo(false);
    } else {
      window.dispatchEvent(new CustomEvent(MEDIA_PLAY_EVENT, { detail: "format-audio" }));
      el.play()
        .then(() => setIsPlayingDemo(true))
        .catch(() => setIsPlayingDemo(false));
    }
  };

  return (
    <section id="formats" className="py-14 sm:py-20 bg-[#FCF9F4] font-holiday-sans">
      <audio
        ref={demoAudioRef}
        src="/audio/nastya-love.mp3"
        preload="none"
        onEnded={() => setIsPlayingDemo(false)}
        onPause={() => setIsPlayingDemo(false)}
      />

      <div className="container mx-auto max-w-5xl px-4">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E2A2B] mb-2">
            Два формати подарунка
          </p>
          <h2 className="font-holiday-serif text-3xl sm:text-4xl font-bold text-[#142921] leading-tight">
            Обери, як зазвучить твоя листівка
          </h2>
          <p className="text-sm sm:text-base text-[#506159] mt-2.5 leading-relaxed">
            Персональна пісня, обкладинка з твого фото чи ілюстрації та друк входять в обидва формати.
          </p>
        </div>

        {/* Two Cards — Flagship Sound Card FIRST on mobile for higher holiday conversion */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* FORMAT 1 (Flagship): Звукова листівка з кнопкою (899 грн) */}
          <div className="group relative flex flex-col bg-white rounded-[1.75rem] overflow-hidden border-2 border-[#C89B54]/70 shadow-[0_20px_50px_-20px_rgba(20,41,33,0.22)]">
            {/* Photo */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2E9DB]">
              <img
                src={newYearSoundImg}
                alt="Звукова новорічна листівка-книжка з кнопкою Play всередині"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#142921]/95 backdrop-blur-sm text-[#F7F1E8] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3 text-[#EBD099]" />
                  Хіт до свят
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 text-[#9E2A2B] px-3 py-1 text-[11px] font-bold shadow-sm">
                  Без телефону
                </span>
              </div>

              <button
                type="button"
                onClick={toggleDemoAudio}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#142921]/85 hover:bg-[#142921] text-white backdrop-blur-md px-3.5 py-2 text-xs font-semibold shadow-md transition-all active:scale-95"
              >
                {isPlayingDemo ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    Пауза
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Послухати приклад
                  </>
                )}
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-7 flex flex-col flex-1">
              <h3 className="font-holiday-serif text-2xl sm:text-[26px] font-bold text-[#142921] leading-snug mb-2">
                Звукова листівка з кнопкою
              </h3>
              <p className="text-sm sm:text-[15px] text-[#4C5C54] leading-relaxed mb-5">
                Відкриваєш книжку, натискаєш кнопку прямо на папері — і твоя пісня звучить наживо прямо з листівки. Ідеально для батьків, коханих і під ялинку.
              </p>

              <ul className="space-y-2.5 mb-6 text-sm text-[#1F332B] font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9E2A2B]/15 text-[#9E2A2B]">
                    <Volume2 className="w-3.5 h-3.5" />
                  </span>
                  <span>Вбудований динамік — грає від натискання кнопки на папері</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E5641]/15 text-[#1E5641]">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>Складана листівка-книжка з твоїм дизайном і теплим текстом</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E5641]/15 text-[#1E5641]">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>Запис пісні в модуль, друк і доставка Новою поштою</span>
                </li>
              </ul>

              <div className="mt-auto pt-4 border-t border-[#EFE7DA] space-y-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#142921]">899</span>
                    <span className="text-base font-bold text-[#6E7C75] ml-1">грн</span>
                  </div>
                  <span className="text-xs font-semibold text-[#1E5641] bg-[#EDF5F1] px-3 py-1 rounded-full">
                    Все включено
                  </span>
                </div>

                <Button
                  onClick={() => openOrderDialog("ny-format-sound", "Замовити звукову листівку")}
                  className="w-full bg-[#9E2A2B] hover:bg-[#842022] text-white rounded-full h-14 text-base font-bold shadow-[0_10px_24px_-6px_rgba(158,42,43,0.45)] transition-all active:scale-[0.98]"
                >
                  Замовити звукову листівку
                </Button>
              </div>
            </div>
          </div>

          {/* FORMAT 2: Класична листівка з QR-кодом (249 грн) */}
          <div className="group relative flex flex-col bg-white rounded-[1.75rem] overflow-hidden border border-[#E4D9C8] shadow-sm hover:shadow-lg transition-shadow">
            {/* Photo */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2E9DB]">
              <img
                src={newYearQrImg}
                alt="Класична новорічна фізична листівка з QR-кодом"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute top-3.5 left-3.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm text-[#142921] px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  <QrCode className="w-3.5 h-3.5 text-[#9E2A2B]" />
                  Класика з QR-кодом
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-7 flex flex-col flex-1">
              <h3 className="font-holiday-serif text-2xl sm:text-[26px] font-bold text-[#142921] leading-snug mb-2">
                Листівка з QR-кодом
              </h3>
              <p className="text-sm sm:text-[15px] text-[#4C5C54] leading-relaxed mb-5">
                Отримувач наводить камеру телефона на QR-код — і одразу відкриває персональну святкову сторінку з піснею, словами та анімацією.
              </p>

              <ul className="space-y-2.5 mb-6 text-sm text-[#1F332B] font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E5641]/15 text-[#1E5641]">
                    <Smartphone className="w-3.5 h-3.5" />
                  </span>
                  <span>Персональна анімована веб-сторінка з піснею назавжди</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E5641]/15 text-[#1E5641]">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>Друк на щільному преміум-картоні формату A6</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E5641]/15 text-[#1E5641]">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>Чудово підходить як доповнення до подарунка або на Санту</span>
                </li>
              </ul>

              <div className="mt-auto pt-4 border-t border-[#EFE7DA] space-y-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#142921]">249</span>
                    <span className="text-base font-bold text-[#6E7C75] ml-1">грн</span>
                  </div>
                  <span className="text-xs font-semibold text-[#5C6B63] bg-[#F4EFE6] px-3 py-1 rounded-full">
                    Все включено
                  </span>
                </div>

                <Button
                  onClick={() => openOrderDialog("ny-format-qr", "Створити QR-листівку")}
                  variant="outline"
                  className="w-full border-2 border-[#142921] bg-white hover:bg-[#142921] text-[#142921] hover:text-white rounded-full h-14 text-base font-bold transition-all active:scale-[0.98]"
                >
                  Створити QR-листівку
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Ultra-scannable 3-row quick comparison */}
        <div className="mt-7 rounded-2xl bg-white border border-[#E8DFD1] p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2 pb-2.5 border-b border-[#EFE7DA] text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#7A6B57]">
            <div>Що порівнюємо</div>
            <div className="text-center text-[#9E2A2B]">Звукова • 899 грн</div>
            <div className="text-center text-[#142921]">QR • 249 грн</div>
          </div>
          <div className="divide-y divide-[#F2EBE0] text-xs sm:text-sm">
            <div className="grid grid-cols-3 gap-2 py-2.5 items-center">
              <span className="text-[#506159]">Як грає пісня</span>
              <span className="text-center font-bold text-[#142921]">Кнопка на папері</span>
              <span className="text-center font-medium text-[#3A4A43]">Скан телефоном</span>
            </div>
            <div className="grid grid-cols-3 gap-2 py-2.5 items-center">
              <span className="text-[#506159]">Потрібен інтернет?</span>
              <span className="text-center font-bold text-[#1E5641]">Ні, грає сама</span>
              <span className="text-center font-medium text-[#3A4A43]">Так, веб-сторінка</span>
            </div>
            <div className="grid grid-cols-3 gap-2 py-2.5 items-center">
              <span className="text-[#506159]">Своє фото / ШІ-арт</span>
              <span className="text-center font-bold text-[#1E5641]">Так, входить</span>
              <span className="text-center font-bold text-[#1E5641]">Так, входить</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
