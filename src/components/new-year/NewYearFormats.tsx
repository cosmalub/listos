import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Gift, Pause, Play, QrCode, Smartphone, Volume2 } from "lucide-react";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import postcardScanImg from "@/assets/postcard-scan.png";
import soundPostcardButtonImg from "@/assets/sound-postcard-button.jpg";

export function NewYearFormats() {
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
    <section id="formats" className="scroll-mt-14 bg-[#FAF7F2] py-12 sm:py-20">
      <audio
        ref={audioRef}
        src="/audio/stepan-birthday.mp3"
        preload="none"
        onEnded={() => setIsPlayingDemo(false)}
        onPause={() => setIsPlayingDemo(false)}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B8293D]">
            Два формати подарунка
          </p>
          <h2 className="ny-display text-3xl font-bold leading-[1.08] text-[#133128] sm:text-5xl">
            Обери, як зазвучить твоя новорічна листівка
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#56635D] sm:text-base">
            В обох форматах — твоя персональна пісня, обкладинка з фото чи ілюстрацією, друк і
            доставка. Обирай: складана звукова книжка з WOW-кнопкою чи легка класика з QR-кодом.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* ============================================================== */}
          {/* FORMAT 1 (Featured for Holidays): Sound Postcard — 899 UAH     */}
          {/* ============================================================== */}
          <article className="relative flex flex-col overflow-hidden rounded-[2rem] border-2 border-[#133128] bg-white shadow-xl shadow-[#133128]/10">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2ECE2]">
              <img
                src={soundPostcardButtonImg}
                alt="Складана звукова листівка-книжка з кнопкою Play на папері"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#133128] px-3.5 py-1.5 text-xs font-bold text-[#E8D2A6] shadow-md">
                  <Volume2 className="h-3.5 w-3.5" />
                  Хіт під ялинку
                </span>
                <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#133128] shadow-sm backdrop-blur-sm">
                  Без телефону
                </span>
              </div>

              <button
                id="ny-format-sound-demo"
                type="button"
                onClick={toggleDemo}
                className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 rounded-full bg-[#133128]/90 px-4 py-2 text-xs font-bold text-[#FAF7F2] shadow-lg backdrop-blur-md transition-transform hover:bg-[#133128] active:scale-95"
              >
                {isPlayingDemo ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current text-[#E8D2A6]" />
                    <span>Пауза</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current text-[#E8D2A6]" />
                    <span>Послухати приклад</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="ny-display text-2xl font-bold leading-tight text-[#133128] sm:text-3xl">
                    Звукова листівка з кнопкою
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#B8293D]">
                    Найсильніший WOW-ефект для мами, батьків або коханої людини
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#56635D] sm:text-[15px]">
                Відкриваєш щільну листівку-книжку, натискаєш кнопку Play прямо на папері — і твоя
                пісня звучить наживо з вбудованого динаміка. Жодних QR-кодів і додатків.
              </p>

              <ul className="mt-5 space-y-2.5 rounded-2xl bg-[#FAF7F2] p-4 border border-[#133128]/10">
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1B2420]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#133128] text-[#E8D2A6]">
                    <Volume2 className="h-3 w-3" />
                  </span>
                  <span>Вбудований динамік — грає від одного натискання</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1B2420]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#133128] text-[#E8D2A6]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Складана листівка-книжка з твоїм фото та привітанням усередині</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1B2420]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#133128] text-[#E8D2A6]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Запис пісні в модуль, друк і доставка Новою поштою</span>
                </li>
              </ul>

              <div className="mt-auto pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-extrabold tracking-tight text-[#133128] sm:text-4xl">
                      899
                    </span>
                    <span className="ml-1 text-base font-bold text-[#56635D]">грн</span>
                  </div>
                  <span className="rounded-full bg-[#133128]/10 px-3 py-1 text-xs font-bold text-[#133128]">
                    Все включено
                  </span>
                </div>

                <button
                  id="ny-format-sound-cta"
                  type="button"
                  onClick={() =>
                    openOrderDialog("new-year-format-sound", "Замовити звукову листівку")
                  }
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#B8293D] px-6 text-base font-bold text-white shadow-md transition-all hover:bg-[#9C1F31] active:scale-[0.98]"
                >
                  <span>Замовити звукову листівку</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>

          {/* ============================================================== */}
          {/* FORMAT 2: Classic QR Postcard — 249 UAH                        */}
          {/* ============================================================== */}
          <article className="relative flex flex-col overflow-hidden rounded-[2rem] border border-[#133128]/15 bg-white shadow-md shadow-[#133128]/5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2ECE2]">
              <img
                src={postcardScanImg}
                alt="Класична фізична листівка з QR-кодом, який сканують телефоном"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#133128] shadow-sm backdrop-blur-sm">
                  <QrCode className="h-3.5 w-3.5 text-[#B8293D]" />
                  Класика з QR-кодом
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div>
                <h3 className="ny-display text-2xl font-bold leading-tight text-[#133128] sm:text-3xl">
                  Класична листівка з QR-кодом
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#56635D]">
                  Ідеально для друзів, колег або доповнення до основного подарунка
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#56635D] sm:text-[15px]">
                Отримувач наводить камеру смартфона на QR-код на звороті — і відкриває святкову
                персональну сторінку з новорічною анімацією, текстом та твоєю піснею.
              </p>

              <ul className="mt-5 space-y-2.5 rounded-2xl bg-[#FAF7F2] p-4 border border-[#133128]/10">
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1B2420]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#133128]/15 text-[#133128]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Друк на щільному преміальному картоні формату A6</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1B2420]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#133128]/15 text-[#133128]">
                    <Smartphone className="h-3 w-3" />
                  </span>
                  <span>Святкова сторінка з піснею, яку можна слухати будь-де</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-[#1B2420]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#133128]/15 text-[#133128]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Доступ до студії, друк і доставка Новою поштою</span>
                </li>
              </ul>

              <div className="mt-auto pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-extrabold tracking-tight text-[#133128] sm:text-4xl">
                      249
                    </span>
                    <span className="ml-1 text-base font-bold text-[#56635D]">грн</span>
                  </div>
                  <span className="rounded-full bg-[#F2ECE2] px-3 py-1 text-xs font-bold text-[#133128]">
                    Все включено
                  </span>
                </div>

                <button
                  id="ny-format-qr-cta"
                  type="button"
                  onClick={() => openOrderDialog("new-year-format-qr", "Створити QR-листівку")}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#133128] px-6 text-base font-bold text-[#FAF7F2] shadow-md transition-all hover:bg-[#1E4639] active:scale-[0.98]"
                >
                  <span>Створити QR-листівку</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* Helpful Multi-Gift Tip */}
        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#C99A49]/35 bg-[#F2ECE2]/80 p-4 sm:items-center sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#133128] text-[#E8D2A6]">
            <Gift className="h-5 w-5" />
          </div>
          <p className="text-xs leading-relaxed text-[#1B2420] sm:text-sm">
            <strong className="font-bold text-[#133128]">Часто беруть одразу дві:</strong> звукову
            листівку (899 грн) для найближчої людини під ялинку — і класичну QR-листівку (249 грн)
            для друзів чи колег. Після першого замовлення отримаєш приємний промокод на наступну!
          </p>
        </div>
      </div>
    </section>
  );
}
