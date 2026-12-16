import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Heart, Pause, Play, QrCode, Smartphone, Volume2 } from "lucide-react";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import postcardScanImg from "@/assets/postcard-scan.png";
import soundPostcardButtonImg from "@/assets/sound-postcard-button.jpg";

export function ValentineFormats() {
  const { openOrderDialog } = useOrderDialog();
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const el = audioRef.current;
    return () => {
      if (el) el.pause();
    };
  }, []);

  const toggleDemo = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlayingDemo) {
      el.pause();
      setIsPlayingDemo(false);
    } else {
      el.play()
        .then(() => setIsPlayingDemo(true))
        .catch(() => setIsPlayingDemo(false));
    }
  };

  return (
    <section id="formats" className="scroll-mt-14 bg-[#FDF8F6] py-12 sm:py-20">
      <audio
        ref={audioRef}
        src="/audio/nastya-love.mp3"
        preload="none"
        onEnded={() => setIsPlayingDemo(false)}
        onPause={() => setIsPlayingDemo(false)}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C8284B]">
            Два формати подарунка
          </p>
          <h2 className="val-display text-3xl font-bold leading-[1.08] text-[#3B1020] sm:text-5xl">
            Обери, як зазвучить твоя валентинка
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#694F58] sm:text-base">
            В обох форматах — ваша персональна пісня, обкладинка з фото чи ілюстрацією, друк і
            доставка. Обирай: складана звукова книжка з WOW-кнопкою чи легка класика з QR-кодом.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* FORMAT 1 (Featured): Sound Postcard — 899 UAH */}
          <article className="relative flex flex-col overflow-hidden rounded-[2rem] border-2 border-[#3B1020] bg-white shadow-xl shadow-[#3B1020]/10">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6EBE8]">
              <img
                src={soundPostcardButtonImg}
                alt="Складана звукова валентинка-книжка з кнопкою Play на папері"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3B1020] px-3.5 py-1.5 text-xs font-bold text-[#F3C9C0] shadow-md">
                  <Volume2 className="h-3.5 w-3.5" />
                  Хіт на 14 лютого
                </span>
                <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#3B1020] shadow-sm backdrop-blur-sm">
                  Без телефона
                </span>
              </div>

              <button
                id="val-format-sound-demo"
                type="button"
                onClick={toggleDemo}
                className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 rounded-full bg-[#3B1020]/90 px-4 py-2 text-xs font-bold text-[#FDF8F6] shadow-lg backdrop-blur-md transition-transform hover:bg-[#3B1020] active:scale-95"
              >
                {isPlayingDemo ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current text-[#F3C9C0]" />
                    <span>Пауза</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current text-[#F3C9C0]" />
                    <span>Послухати приклад</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div>
                <h3 className="val-display text-2xl font-bold leading-tight text-[#3B1020] sm:text-3xl">
                  Звукова книжка з&nbsp;кнопкою&nbsp;Play
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#C8284B]">
                  Найсильніший WOW-ефект на побаченні чи романтичній вечері
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#694F58] sm:text-[15px]">
                Людина відкриває щільну листівку-книжку, натискає кнопку Play прямо на папері — і
                ваша пісня звучить наживо з вбудованого динаміка. Жодних QR-кодів і додатків.
              </p>

              <ul className="mt-5 space-y-2.5 rounded-2xl border border-[#3B1020]/10 bg-[#FDF8F6] p-4">
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#26151B]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B1020] text-[#F3C9C0]">
                    <Volume2 className="h-3 w-3" />
                  </span>
                  <span>Вбудований динамік — грає від одного натискання</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#26151B]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B1020] text-[#F3C9C0]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Складана книжка з вашим спільним фото та словами усередині</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#26151B]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B1020] text-[#F3C9C0]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Запис пісні в модуль, друк і доставка Новою поштою</span>
                </li>
              </ul>

              <div className="mt-auto pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-extrabold tracking-tight text-[#3B1020] sm:text-4xl">
                      899
                    </span>
                    <span className="ml-1 text-base font-bold text-[#694F58]">грн</span>
                  </div>
                  <span className="rounded-full bg-[#3B1020]/10 px-3 py-1 text-xs font-bold text-[#3B1020]">
                    Все включено
                  </span>
                </div>

                <button
                  id="val-format-sound-cta"
                  type="button"
                  onClick={() =>
                    openOrderDialog("valentine-format-sound", "Замовити звукову листівку")
                  }
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#C8284B] px-6 text-base font-bold text-white shadow-md transition-all hover:bg-[#A81E3C] active:scale-[0.98]"
                >
                  <span>Замовити звукову листівку</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>

          {/* FORMAT 2: Classic QR Postcard — 249 UAH */}
          <article className="relative flex flex-col overflow-hidden rounded-[2rem] border border-[#3B1020]/15 bg-white shadow-md shadow-[#3B1020]/5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6EBE8]">
              <img
                src={postcardScanImg}
                alt="Класична фізична валентинка з QR-кодом, який сканують телефоном"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#3B1020] shadow-sm backdrop-blur-sm">
                  <QrCode className="h-3.5 w-3.5 text-[#C8284B]" />
                  Класика з QR-кодом
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div>
                <h3 className="val-display text-2xl font-bold leading-tight text-[#3B1020] sm:text-3xl">
                  Паперова валентинка з QR-кодом
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#694F58]">
                  Ідеальне доповнення до букета, вечері чи основного подарунка
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#694F58] sm:text-[15px]">
                Отримувач наводить камеру смартфона на QR-код на звороті — і відкриває романтичну
                анімовану сторінку з текстом і вашою піснею, яку можна слухати будь-де.
              </p>

              <ul className="mt-5 space-y-2.5 rounded-2xl border border-[#3B1020]/10 bg-[#FDF8F6] p-4">
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#26151B]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B1020]/15 text-[#3B1020]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Друк на щільному преміальному картоні формату A6</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#26151B]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B1020]/15 text-[#3B1020]">
                    <Smartphone className="h-3 w-3" />
                  </span>
                  <span>Анімована сторінка з піснею, що залишається назавжди</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#26151B]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B1020]/15 text-[#3B1020]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Доступ до студії, друк і доставка Новою поштою</span>
                </li>
              </ul>

              <div className="mt-auto pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-extrabold tracking-tight text-[#3B1020] sm:text-4xl">
                      249
                    </span>
                    <span className="ml-1 text-base font-bold text-[#694F58]">грн</span>
                  </div>
                  <span className="rounded-full bg-[#F6EBE8] px-3 py-1 text-xs font-bold text-[#3B1020]">
                    Все включено
                  </span>
                </div>

                <button
                  id="val-format-qr-cta"
                  type="button"
                  onClick={() => openOrderDialog("valentine-format-qr", "Створити QR-листівку")}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#3B1020] px-6 text-base font-bold text-[#FDF8F6] shadow-md transition-all hover:bg-[#53192E] active:scale-[0.98]"
                >
                  <span>Створити QR-листівку</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#C8284B]/20 bg-[#F6EBE8]/85 p-4 sm:items-center sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B1020] text-[#F3C9C0]">
            <Heart className="h-5 w-5" />
          </div>
          <p className="text-xs leading-relaxed text-[#26151B] sm:text-sm">
            <strong className="font-bold text-[#3B1020]">Ідея на 14 лютого:</strong> поклади
            Звукову книжку в букет або на стіл перед вечерею — людина відкриває її й одразу чує
            вашу пісню, без жодних підказок.
          </p>
        </div>
      </div>
    </section>
  );
}
