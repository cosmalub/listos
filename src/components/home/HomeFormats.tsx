import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Gift, Pause, Play, QrCode, Smartphone, Volume2 } from "lucide-react";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import postcardScanImg from "@/assets/postcard-scan.png";
import soundPostcardButtonImg from "@/assets/sound-postcard-button.jpg";

export function HomeFormats() {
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
    <section id="formats" className="scroll-mt-14 bg-[#F3ECE7] py-12 sm:py-20 home-grain">
      <audio
        ref={audioRef}
        src="/audio/nastya-love.mp3"
        preload="none"
        onEnded={() => setIsPlayingDemo(false)}
        onPause={() => setIsPlayingDemo(false)}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C93B6B]">
            Два фізичні формати
          </p>
          <h2 className="home-display text-3xl font-bold leading-[1.08] text-[#241734] sm:text-5xl">
            Обери, як зазвучить твоя листівка
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5E5469] sm:text-base">
            В обох форматах — твоя персональна пісня, обкладинка з фото чи ілюстрацією, друк і
            доставка Новою поштою. Обирай: складана звукова книжка з кнопкою Play чи легка класика з
            QR-кодом.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* FORMAT 1: Sound Postcard — 899 UAH */}
          <article className="relative flex flex-col overflow-hidden rounded-[2rem] border-2 border-[#241734] bg-white shadow-xl shadow-[#241734]/10">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3ECE7]">
              <img
                src={soundPostcardButtonImg}
                alt="Складана звукова листівка-книжка з кнопкою Play на папері"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#241734] px-3.5 py-1.5 text-xs font-bold text-[#F2C9B6] shadow-md">
                  <Volume2 className="h-3.5 w-3.5" />
                  Хіт подарунків
                </span>
                <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#241734] shadow-sm backdrop-blur-sm">
                  Без телефону
                </span>
              </div>

              <button
                id="home-format-sound-demo"
                type="button"
                onClick={toggleDemo}
                className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 rounded-full bg-[#241734]/90 px-4 py-2 text-xs font-bold text-[#FAF7F4] shadow-lg backdrop-blur-md transition-transform hover:bg-[#241734] active:scale-95"
              >
                {isPlayingDemo ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current text-[#F2C9B6]" />
                    <span>Пауза</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current text-[#F2C9B6]" />
                    <span>Послухати приклад</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div>
                <h3 className="home-display text-2xl font-bold leading-tight text-[#241734] sm:text-3xl">
                  Звукова листівка-книжка
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#C93B6B]">
                  Найсильніший WOW-ефект для мами, батьків або коханої людини
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#5E5469] sm:text-[15px]">
                Відкриваєш щільну листівку-книжку, натискаєш кнопку Play прямо на папері — і твоя
                пісня звучить наживо з вбудованого динаміка. Жодних QR-кодів і додатків.
              </p>

              <ul className="mt-5 space-y-2.5 rounded-2xl border border-[#241734]/10 bg-[#FAF7F4] p-4">
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1F1829]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#241734] text-[#F2C9B6]">
                    <Volume2 className="h-3 w-3" />
                  </span>
                  <span>Вбудований динамік — грає від одного натискання</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1F1829]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#241734] text-[#F2C9B6]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Складана листівка-книжка з твоїм фото та привітанням усередині</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1F1829]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#241734] text-[#F2C9B6]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Запис пісні в модуль, друк і доставка Новою поштою</span>
                </li>
              </ul>

              <div className="mt-auto pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-extrabold tracking-tight text-[#241734] sm:text-4xl">
                      899
                    </span>
                    <span className="ml-1 text-base font-bold text-[#5E5469]">грн</span>
                  </div>
                  <span className="rounded-full bg-[#241734]/10 px-3 py-1 text-xs font-bold text-[#241734]">
                    Все включено
                  </span>
                </div>

                <button
                  id="home-format-sound-cta"
                  type="button"
                  onClick={() =>
                    openOrderDialog("homepage-product-sound", "Замовити звукову листівку")
                  }
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#C93B6B] px-6 text-base font-bold text-white shadow-md transition-all hover:bg-[#AD2D58] active:scale-[0.98]"
                >
                  <span>Замовити звукову листівку</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>

          {/* FORMAT 2: Classic QR Postcard — 249 UAH */}
          <article className="relative flex flex-col overflow-hidden rounded-[2rem] border border-[#241734]/15 bg-white shadow-md shadow-[#241734]/5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3ECE7]">
              <img
                src={postcardScanImg}
                alt="Класична фізична листівка з QR-кодом, який сканують телефоном"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#241734] shadow-sm backdrop-blur-sm">
                  <QrCode className="h-3.5 w-3.5 text-[#C93B6B]" />
                  Класика з QR-кодом
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div>
                <h3 className="home-display text-2xl font-bold leading-tight text-[#241734] sm:text-3xl">
                  Паперова листівка з QR-кодом
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#5E5469]">
                  Ідеально для друзів, колег або як особливе доповнення до подарунка
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#5E5469] sm:text-[15px]">
                Отримувач наводить камеру смартфона на QR-код на звороті — і відкриває персональну
                анімовану вебсторінку з твоєю піснею та текстом привітання.
              </p>

              <ul className="mt-5 space-y-2.5 rounded-2xl border border-[#241734]/10 bg-[#FAF7F4] p-4">
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1F1829]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#241734]/15 text-[#241734]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Друк на щільному преміальному картоні формату A6</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1F1829]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#241734]/15 text-[#241734]">
                    <Smartphone className="h-3 w-3" />
                  </span>
                  <span>Персональна анімована сторінка з піснею назавжди</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1F1829]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#241734]/15 text-[#241734]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Доступ до студії, друк і доставка Новою поштою</span>
                </li>
              </ul>

              <div className="mt-auto pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-extrabold tracking-tight text-[#241734] sm:text-4xl">
                      249
                    </span>
                    <span className="ml-1 text-base font-bold text-[#5E5469]">грн</span>
                  </div>
                  <span className="rounded-full bg-[#F3ECE7] px-3 py-1 text-xs font-bold text-[#241734]">
                    Все включено
                  </span>
                </div>

                <button
                  id="home-format-qr-cta"
                  type="button"
                  onClick={() => openOrderDialog("homepage-product-qr", "Створити QR-листівку")}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#241734] px-6 text-base font-bold text-[#FAF7F4] shadow-md transition-all hover:bg-[#332149] active:scale-[0.98]"
                >
                  <span>Створити QR-листівку</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* Helpful Tip */}
        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#C93B6B]/20 bg-[#FAF7F4] p-4 sm:items-center sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#241734] text-[#F2C9B6]">
            <Gift className="h-5 w-5" />
          </div>
          <p className="text-xs leading-relaxed text-[#1F1829] sm:text-sm">
            <strong className="font-bold text-[#241734]">Швидка підказка:</strong> якщо даруєш
            найріднішій людині або батькам — обирай звукову книжку (899 грн). Якщо шукаєш стильний
            сюрприз другу, колезі чи до основного подарунка — ідеально підійде паперова з QR (249
            грн).
          </p>
        </div>
      </div>
    </section>
  );
}
