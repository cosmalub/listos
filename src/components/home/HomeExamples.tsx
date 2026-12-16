import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Pause, Play, QrCode, Quote, Volume2 } from "lucide-react";
import { HOME_SONG_EXAMPLES } from "@/data/homeData";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import type { HomeProductFormat } from "@/pages/Index";
import soundPostcardButtonImg from "@/assets/sound-postcard-button.jpg";

interface HomeExamplesProps {
  selectedFormat: HomeProductFormat;
  onSelectFormat: (format: HomeProductFormat) => void;
}

export function HomeExamples({ selectedFormat, onSelectFormat }: HomeExamplesProps) {
  const { openOrderDialog } = useOrderDialog();
  const [selectedId, setSelectedId] = useState(HOME_SONG_EXAMPLES[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const active =
    HOME_SONG_EXAMPLES.find((item) => item.id === selectedId) ?? HOME_SONG_EXAMPLES[0];

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setProgress(0);
  }, [active.id]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) audio.pause();
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const ctaText =
    selectedFormat === "sound"
      ? "Замовити звукову · 899 грн"
      : "Замовити з QR · 249 грн";

  const handleCta = () => {
    const source =
      selectedFormat === "sound"
        ? `home-example-sound-${active.id}`
        : `home-example-qr-${active.id}`;
    openOrderDialog(source, ctaText);
  };

  return (
    <section id="examples" className="scroll-mt-14 bg-[#F3ECE7] py-12 sm:py-20 home-grain">
      <audio
        ref={audioRef}
        src={active.audioSrc}
        preload="none"
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (el.duration && Number.isFinite(el.duration)) {
            setProgress((el.currentTime / el.duration) * 100);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setProgress(0);
        }}
        onPause={() => setIsPlaying(false)}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-5 max-w-2xl sm:mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C93B6B]">
            Реальні приклади пісень
          </p>
          <h2 className="home-display text-3xl font-bold leading-[1.08] text-[#241734] sm:text-5xl">
            Обери ситуацію — і послухай, як звучить готова листівка
          </h2>
        </div>

        {/* Step 1: Situation Tabs (scrollable on mobile) */}
        <div
          className="home-no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-7 sm:flex-wrap sm:px-0"
          role="tablist"
          aria-label="Приклади пісень за ситуацією"
        >
          {HOME_SONG_EXAMPLES.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                id={`home-example-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-all ${
                  isSelected
                    ? "bg-[#241734] text-[#FAF7F4] shadow-md shadow-[#241734]/15"
                    : "border border-[#241734]/15 bg-[#FAF7F4] text-[#1F1829]/80 hover:border-[#241734]/40"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Interactive Split Showcase Card */}
        <div className="grid grid-cols-1 gap-6 rounded-[2rem] border border-[#241734]/10 bg-[#FAF7F4] p-4 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* Right (first on mobile): Format Switcher + Visual + Real Audio Player + CTA */}
          <div className="order-1 flex flex-col overflow-hidden rounded-3xl bg-[#241734] text-[#FAF7F4] shadow-lg lg:order-2 lg:col-span-6">
            {/* Step 2: Symmetric 2-Row Product Type Switcher */}
            <div className="border-b border-[#FAF7F4]/10 bg-[#180E25] p-2.5">
              <div
                role="tablist"
                aria-label="Тип фізичної листівки для прикладу"
                className="grid grid-cols-2 gap-1.5 rounded-2xl bg-white/5 p-1"
              >
                <button
                  id="home-example-format-sound"
                  type="button"
                  role="tab"
                  aria-selected={selectedFormat === "sound"}
                  onClick={() => onSelectFormat("sound")}
                  className={`flex flex-col items-center justify-center rounded-xl px-2 py-2 transition-all sm:flex-row sm:gap-1.5 ${
                    selectedFormat === "sound"
                      ? "bg-[#FAF7F4] text-[#241734] shadow-sm"
                      : "text-[#FAF7F4]/75 hover:text-[#FAF7F4]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap sm:text-[13px]">
                    <Volume2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        selectedFormat === "sound" ? "text-[#C93B6B]" : "text-[#F2C9B6]"
                      }`}
                    />
                    <span>Звукова книжка</span>
                  </span>
                  <span
                    className={`text-[11px] font-extrabold whitespace-nowrap sm:text-xs ${
                      selectedFormat === "sound" ? "text-[#C93B6B]" : "text-[#F2C9B6]"
                    }`}
                  >
                    899 грн
                  </span>
                </button>

                <button
                  id="home-example-format-qr"
                  type="button"
                  role="tab"
                  aria-selected={selectedFormat === "qr"}
                  onClick={() => onSelectFormat("qr")}
                  className={`flex flex-col items-center justify-center rounded-xl px-2 py-2 transition-all sm:flex-row sm:gap-1.5 ${
                    selectedFormat === "qr"
                      ? "bg-[#FAF7F4] text-[#241734] shadow-sm"
                      : "text-[#FAF7F4]/75 hover:text-[#FAF7F4]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap sm:text-[13px]">
                    <QrCode
                      className={`h-3.5 w-3.5 shrink-0 ${
                        selectedFormat === "qr" ? "text-[#C93B6B]" : "text-[#F2C9B6]"
                      }`}
                    />
                    <span>Паперова з QR</span>
                  </span>
                  <span
                    className={`text-[11px] font-extrabold whitespace-nowrap sm:text-xs ${
                      selectedFormat === "qr" ? "text-[#C93B6B]" : "text-[#F2C9B6]"
                    }`}
                  >
                    249 грн
                  </span>
                </button>
              </div>
            </div>

            {/* Clean Visual Preview Header + Images (zero overlapping badges!) */}
            <div className="relative bg-[#180E25] px-4 pb-5 pt-3 sm:px-6">
              <div
                className="pointer-events-none absolute inset-0 opacity-25 blur-2xl"
                style={{ background: "radial-gradient(circle, #C93B6B 0%, transparent 65%)" }}
                aria-hidden="true"
              />

              <p className="relative z-10 mb-3 text-center text-[11px] font-semibold tracking-wide text-[#F2C9B6]">
                {selectedFormat === "qr"
                  ? "Лицьова обкладинка + зворот із QR-кодом"
                  : "Твоя обкладинка + книжка з кнопкою Play усередині"}
              </p>

              <div className="relative z-10 flex aspect-[16/10] w-full items-center justify-center gap-3 sm:aspect-[4/3] sm:gap-4">
                {selectedFormat === "qr" ? (
                  <>
                    <div className="flex h-full max-w-[46%] items-center justify-center">
                      <img
                        src={active.frontImage}
                        alt={`Лицьова сторона листівки: ${active.songTitle}`}
                        loading="lazy"
                        className="max-h-full w-auto rounded-xl object-contain shadow-2xl ring-1 ring-white/20"
                      />
                    </div>
                    <div className="flex h-full max-w-[46%] items-center justify-center">
                      <img
                        src={active.backImage}
                        alt={`Зворотна сторона з QR-кодом: ${active.songTitle}`}
                        loading="lazy"
                        className="max-h-full w-auto rounded-xl object-contain shadow-2xl ring-1 ring-white/20"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex h-full max-w-[44%] items-center justify-center">
                      <img
                        src={active.frontImage}
                        alt={`Обкладинка звукової книжки: ${active.songTitle}`}
                        loading="lazy"
                        className="max-h-full w-auto rounded-xl object-contain shadow-2xl ring-1 ring-white/20"
                      />
                    </div>
                    <div className="flex h-full max-w-[50%] items-center justify-center">
                      <img
                        src={soundPostcardButtonImg}
                        alt="Розворот звукової книжки із кнопкою Play усередині"
                        loading="lazy"
                        className="h-full w-full rounded-xl object-cover shadow-2xl ring-1 ring-[#F2C9B6]/35"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
              <div>
                {/* Embedded Audio Player for the exact real song */}
                <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#F2C9B6]/20 bg-[#180E25]/85 p-3 sm:p-3.5">
                  <button
                    id="home-example-audio-toggle"
                    type="button"
                    onClick={toggleAudio}
                    aria-label={isPlaying ? "Поставити на паузу" : "Послухати приклад пісні"}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2C9B6] text-[#241734] shadow transition-transform hover:scale-105 active:scale-95"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] font-bold leading-snug text-[#FAF7F4] sm:text-sm">
                        {active.songTitle}
                      </p>
                      <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#F2C9B6]" aria-hidden="true" />
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#FAF7F4]/15">
                      <div
                        className="h-full rounded-full bg-[#F2C9B6] transition-all duration-150"
                        style={{ width: `${Math.max(progress, isPlaying ? 5 : 0)}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-[#FAF7F4]/65">{active.authorLabel}</p>
                  </div>
                </div>

                {/* Real Customer Reaction */}
                <div className="flex items-start gap-2.5 rounded-2xl bg-white/5 p-3.5">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C9B6]" aria-hidden="true" />
                  <p className="text-xs italic leading-relaxed text-[#FAF7F4]/90 sm:text-sm">
                    {active.reactionQuote}
                  </p>
                </div>
              </div>

              <button
                id="home-example-cta"
                type="button"
                onClick={handleCta}
                className="mt-4 flex h-13 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C93B6B] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#AD2D58] active:scale-[0.98] sm:mt-5 sm:text-base"
              >
                <span>{ctaText}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Left: Story + Highlights + Dynamic Format Summary */}
          <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-6">
            <div>
              <span className="mb-2 inline-block rounded-full bg-[#241734]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#241734]">
                {active.badge}
              </span>
              <h3 className="home-display text-2xl font-bold leading-snug text-[#241734] sm:text-3xl">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5469] sm:text-base">
                {active.story}
              </p>

              <div className="mt-5 sm:mt-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#241734]/65">
                  Що зробило цю пісню особливою:
                </p>
                <ul className="space-y-2.5">
                  {active.highlights.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm font-medium leading-relaxed text-[#1F1829] sm:text-[15px]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#241734]/10 text-[#241734]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#C93B6B]/20 bg-[#F3ECE7]/80 p-4 text-xs leading-relaxed text-[#1F1829]/85 sm:text-sm">
              <p className="font-bold text-[#241734]">
                {selectedFormat === "sound"
                  ? "Обрано: Звукова книжка · 899 грн"
                  : "Обрано: Паперова з QR · 249 грн"}
              </p>
              <p className="mt-1">
                {selectedFormat === "sound"
                  ? "Щільна складана листівка-книжка з кнопкою Play і динаміком усередині — грає наживо без телефону. Ідеально для батьків та найближчих."
                  : "Преміальний картон формату A6: на лицьовій твоя обкладинка, на звороті — привітання та QR-код на святкову сторінку з піснею."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
