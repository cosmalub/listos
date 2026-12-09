import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import { QrCode, Smartphone, Volume2, Check, Sparkles, Play, Pause } from "lucide-react";
import postcardScanImg from "@/assets/postcard-scan.png";
import soundPostcardButtonImg from "@/assets/sound-postcard-button.jpg";

interface ProductFormatCardsProps {
   /** Source для існуючого openOrderDialog. Контракт замовлення не змінюється. */
   qrOrderSource?: string;
}

/**
 * Дві фірмові карточки фізичних форматів листівки у стилістиці Листосика
 * з предметними фото, булітами переваг та виразним блоком ціни.
 */
export function ProductFormatCards({ qrOrderSource = "homepage-product-qr" }: ProductFormatCardsProps) {
   const { openOrderDialog } = useOrderDialog();
   const [isPlayingDemo, setIsPlayingDemo] = useState(false);
   const demoAudioRef = useRef<HTMLAudioElement | null>(null);

   useEffect(() => {
      return () => {
         if (demoAudioRef.current) {
            demoAudioRef.current.pause();
         }
      };
   }, []);

   const toggleDemoAudio = () => {
      const el = demoAudioRef.current;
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
         <audio
            ref={demoAudioRef}
            src="/audio/grandma-thanks.mp3"
            preload="none"
            onEnded={() => setIsPlayingDemo(false)}
            onPause={() => setIsPlayingDemo(false)}
         />

         {/* ================================================================= */}
         {/* ФОРМАТ 1: Фізична листівка з QR-кодом (249 грн)                   */}
         {/* ================================================================= */}
         <div className="group relative h-full flex flex-col bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-[#E6E6FA] hover:border-[#B8B3FF]">
            {/* Product Photo */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F7FF]">
               <img
                  src={postcardScanImg}
                  alt="Класична фізична листівка з QR-кодом, який сканують телефоном"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
               />
               <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm text-[#6A5ACD] px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase shadow-sm border border-[#D8D0FF]">
                     <QrCode className="w-3.5 h-3.5" />
                     Класика з QR-кодом
                  </span>
               </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col flex-1">
               {/* Title & Description */}
               <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-tight">
                  Класична листівка з QR-кодом
               </h3>
               <p className="text-base text-gray-600 leading-relaxed mb-6">
                  Отримувач наводить камеру телефона на QR-код — і одразу відкриває персональну веб-сторінку з твоєю піснею, текстом та святковою анімацією.
               </p>

               {/* Feature Pills */}
               <div className="bg-[#F8F7FF] rounded-2xl p-4 mb-6 border border-[#E6E6FA] space-y-2.5">
                  <div className="flex items-center gap-2.5 text-sm text-gray-700 font-medium">
                     <div className="w-5 h-5 rounded-full bg-[#6A5ACD]/15 text-[#6A5ACD] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                     </div>
                     <span>Друк на преміум-картоні формату A6</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-gray-700 font-medium">
                     <div className="w-5 h-5 rounded-full bg-[#6A5ACD]/15 text-[#6A5ACD] flex items-center justify-center shrink-0">
                        <Smartphone className="w-3.5 h-3.5" />
                     </div>
                     <span>Персональна анімована сторінка з піснею</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-gray-700 font-medium">
                     <div className="w-5 h-5 rounded-full bg-[#6A5ACD]/15 text-[#6A5ACD] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                     </div>
                     <span>Доставка «Новою поштою» по Україні</span>
                  </div>
               </div>

               {/* Price & CTA */}
               <div className="mt-auto pt-2 space-y-4">
                  <div className="flex items-baseline justify-between px-1">
                     <div>
                        <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">249</span>
                        <span className="text-lg font-bold text-gray-500 ml-1">грн</span>
                     </div>
                     <span className="text-xs sm:text-sm font-semibold text-[#6A5ACD] bg-[#F3F0FF] px-3 py-1 rounded-full">
                        Все включено
                     </span>
                  </div>

                  <Button
                     onClick={() => openOrderDialog(qrOrderSource, 'Створити QR-листівку')}
                     className="w-full bg-gradient-to-r from-[#6A5ACD] via-[#9370DB] to-[#FF85A2] text-white hover:opacity-95 rounded-full px-6 py-6 text-base font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all h-auto"
                  >
                     Створити QR-листівку
                  </Button>
               </div>
            </div>
         </div>

         {/* ================================================================= */}
         {/* ФОРМАТ 2: Фізична листівка зі звуковою кнопкою (899 грн)          */}
         {/* ================================================================= */}
         <div className="group relative h-full flex flex-col bg-gradient-to-b from-white via-white to-[#FFF5F8]/60 rounded-[2rem] overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border-2 border-[#FFB8D0]/80 hover:border-[#FF85A2]">
            {/* Product Photo with subtle audio demo pill */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF5F8]">
               <img
                  src={soundPostcardButtonImg}
                  alt="Складана музична листівка-книжка зі вбудованою кнопкою Play на папері"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
               />
               <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm text-[#D6336C] px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase shadow-sm border border-[#FFCCE0]">
                     <Volume2 className="w-3.5 h-3.5" />
                     Зі звуковим модулем
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FF85A2] to-[#9370DB] text-white px-3 py-1.5 text-xs font-bold shadow-sm">
                     <Sparkles className="w-3 h-3" />
                     WOW-ефект
                  </span>
               </div>
               <button
                  type="button"
                  onClick={toggleDemoAudio}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-gray-900/80 hover:bg-gray-900 text-white backdrop-blur-md px-3.5 py-2 text-xs font-semibold shadow-md transition-all active:scale-95"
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

            <div className="p-6 sm:p-8 flex flex-col flex-1">
               {/* Title & Description */}
               <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-tight">
                  Звукова листівка з кнопкою
               </h3>
               <p className="text-base text-gray-600 leading-relaxed mb-6">
                  Відкриваєш листівку, натискаєш кнопку прямо на папері — і твоя пісня звучить наживо! Всередині вбудовано справжній динамік, без телефону та QR-коду.
               </p>

               {/* Feature Pills */}
               <div className="bg-gradient-to-br from-[#FFF5F8] to-[#F8F5FF] rounded-2xl p-4 mb-6 border border-[#FFD6E7] space-y-2.5">
                  <div className="flex items-center gap-2.5 text-sm text-gray-800 font-medium">
                     <div className="w-5 h-5 rounded-full bg-[#FF85A2]/20 text-[#D6336C] flex items-center justify-center shrink-0">
                        <Volume2 className="w-3.5 h-3.5" />
                     </div>
                     <span>Вбудований динамік — грає від натискання кнопки</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-gray-800 font-medium">
                     <div className="w-5 h-5 rounded-full bg-[#FF85A2]/20 text-[#D6336C] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                     </div>
                     <span>Складана листівка-книжка з твоїм дизайном і текстом</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-gray-800 font-medium">
                     <div className="w-5 h-5 rounded-full bg-[#FF85A2]/20 text-[#D6336C] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                     </div>
                     <span>Запис твоєї пісні в модуль, друк і доставка</span>
                  </div>
               </div>

               {/* Price & CTA */}
               <div className="mt-auto pt-2 space-y-4">
                  <div className="flex items-baseline justify-between px-1">
                     <div>
                        <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#D6336C] via-[#9370DB] to-[#6A5ACD]">
                           899
                        </span>
                        <span className="text-lg font-bold text-gray-500 ml-1">грн</span>
                     </div>
                     <span className="text-xs sm:text-sm font-semibold text-[#D6336C] bg-[#FFF0F5] px-3 py-1 rounded-full border border-[#FFCCE0]/60">
                        Все включено
                     </span>
                  </div>

                  <Button
                     onClick={() => openOrderDialog("homepage-product-sound", "Створити звукову листівку")}
                     className="w-full bg-gradient-to-r from-[#FF85A2] via-[#9370DB] to-[#6A5ACD] text-white hover:opacity-95 rounded-full px-6 py-6 text-base font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all h-auto"
                  >
                     Замовити звукову листівку
                  </Button>
               </div>
            </div>
         </div>

      </div>
   );
}
