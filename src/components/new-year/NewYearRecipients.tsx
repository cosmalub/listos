import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Music2, Pause, Play, QrCode, Volume2 } from "lucide-react";
import { NEW_YEAR_RECIPIENTS } from "@/data/newYearData";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import type { NewYearProductFormat } from "@/pages/NewYearLanding";
import postcardScanImg from "@/assets/postcard-scan.png";

interface NewYearRecipientsProps {
  selectedFormat: NewYearProductFormat;
  onSelectFormat: (format: NewYearProductFormat) => void;
}

export function NewYearRecipients({
  selectedFormat,
  onSelectFormat,
}: NewYearRecipientsProps) {
  const { openOrderDialog } = useOrderDialog();
  const [selectedId, setSelectedId] = useState(NEW_YEAR_RECIPIENTS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const active =
    NEW_YEAR_RECIPIENTS.find((r) => r.id === selectedId) ?? NEW_YEAR_RECIPIENTS[0];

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
        ? `new-year-recipient-sound-${active.id}`
        : `new-year-recipient-qr-${active.id}`;
    openOrderDialog(source, ctaText);
  };

  return (
    <section id="for-whom" className="scroll-mt-14 bg-[#F2ECE2] py-12 sm:py-20 ny-grain">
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
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B8293D]">
            Кому ти готуєш подарунок?
          </p>
          <h2 className="ny-display text-3xl font-bold leading-[1.08] text-[#133128] sm:text-5xl">
            Обери близьку людину — і послухай, якою може бути пісня
          </h2>
        </div>

        {/* Scrollable Recipient Tabs (Mobile Thumb-Friendly) */}
        <div
          className="ny-no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-7 sm:flex-wrap sm:px-0"
          role="tablist"
          aria-label="Отримувач подарунку"
        >
          {NEW_YEAR_RECIPIENTS.map((recipient) => {
            const isSelected = recipient.id === active.id;
            return (
              <button
                key={recipient.id}
                id={`ny-recipient-tab-${recipient.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(recipient.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-all ${
                  isSelected
                    ? "bg-[#133128] text-[#FAF7F2] shadow-md shadow-[#133128]/15"
                    : "border border-[#133128]/15 bg-[#FAF7F2] text-[#1B2420]/80 hover:border-[#133128]/40"
                }`}
              >
                {recipient.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Content Split Card */}
        <div className="grid grid-cols-1 gap-6 rounded-[2rem] border border-[#133128]/10 bg-[#FAF7F2] p-4 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* Right (first on mobile): Format Switcher + Visual + Audio Player + Lyrics + CTA */}
          <div className="order-1 flex flex-col overflow-hidden rounded-3xl bg-[#133128] text-[#FAF7F2] shadow-lg lg:order-2 lg:col-span-6">
            {/* Symmetric 2-Row Product Type Switcher */}
            <div className="border-b border-[#FAF7F2]/10 bg-[#0D231C] p-2.5">
              <div
                role="tablist"
                aria-label="Тип фізичної листівки"
                className="grid grid-cols-2 gap-1.5 rounded-2xl bg-white/5 p-1"
              >
                <button
                  id="ny-recipient-format-sound"
                  type="button"
                  role="tab"
                  aria-selected={selectedFormat === "sound"}
                  onClick={() => onSelectFormat("sound")}
                  className={`flex flex-col items-center justify-center rounded-xl px-2 py-2 transition-all sm:flex-row sm:gap-1.5 ${
                    selectedFormat === "sound"
                      ? "bg-[#FAF7F2] text-[#133128] shadow-sm"
                      : "text-[#FAF7F2]/75 hover:text-[#FAF7F2]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap sm:text-[13px]">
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
                  id="ny-recipient-format-qr"
                  type="button"
                  role="tab"
                  aria-selected={selectedFormat === "qr"}
                  onClick={() => onSelectFormat("qr")}
                  className={`flex flex-col items-center justify-center rounded-xl px-2 py-2 transition-all sm:flex-row sm:gap-1.5 ${
                    selectedFormat === "qr"
                      ? "bg-[#FAF7F2] text-[#133128] shadow-sm"
                      : "text-[#FAF7F2]/75 hover:text-[#FAF7F2]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap sm:text-[13px]">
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
            </div>

            {/* Clean Visual Preview Header + Dual Side-by-Side Images (zero badge overlap) */}
            <div className="bg-[#0D231C] px-4 pb-5 pt-3 sm:px-6">
              <p className="mb-3 text-center text-[11px] font-semibold tracking-wide text-[#E8D2A6]">
                {selectedFormat === "sound"
                  ? `${active.postcardStyleLabel} + книжка з\u00A0кнопкою\u00A0Play`
                  : `${active.postcardStyleLabel} + паперова картка з\u00A0QR-кодом`}
              </p>

              <div className="grid aspect-[16/10] w-full grid-cols-2 gap-3 sm:aspect-[4/3] sm:gap-4">
                <div className="overflow-hidden rounded-xl shadow-xl ring-1 ring-white/15">
                  <img
                    src={active.postcardImage}
                    alt={`Приклад новорічної обкладинки: ${active.label}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl shadow-xl ring-1 ring-[#E8D2A6]/30">
                  <img
                    src={
                      selectedFormat === "sound"
                        ? "/new-year/hero-postcard.jpg"
                        : postcardScanImg
                    }
                    alt={
                      selectedFormat === "sound"
                        ? "Розворот звукової книжки із кнопкою Play"
                        : "Класична листівка формату A6 із QR-кодом"
                    }
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
              <div>
                {/* Embedded Audio Preview Bar */}
                <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#E8D2A6]/20 bg-[#0D231C]/80 p-3">
                  <button
                    id="ny-recipient-audio-toggle"
                    type="button"
                    onClick={toggleAudio}
                    aria-label={isPlaying ? "Поставити на паузу" : "Послухати приклад пісні"}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8D2A6] text-[#133128] shadow transition-transform hover:scale-105 active:scale-95"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold leading-snug text-[#FAF7F2] sm:text-sm">
                        {active.audioTitle}
                      </p>
                      <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#E8D2A6]" aria-hidden="true" />
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#FAF7F2]/15">
                      <div
                        className="h-full rounded-full bg-[#E8D2A6] transition-all duration-150"
                        style={{ width: `${Math.max(progress, isPlaying ? 5 : 0)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Sample Chorus Snippet */}
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8D2A6]">
                  <Music2 className="h-3.5 w-3.5" />
                  <span>Приклад рядків у пісні</span>
                </div>

                <blockquote className="ny-display space-y-1 text-[1.22rem] italic leading-snug text-[#FAF7F2] sm:text-[1.42rem]">
                  {active.sampleChorus.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </blockquote>
              </div>

              <button
                id="ny-recipient-cta"
                type="button"
                onClick={handleCta}
                className="mt-5 flex h-13 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B8293D] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#9C1F31] active:scale-[0.98] sm:text-base"
              >
                <span>{ctaText}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Left: Emotional Insight + Song Angles + Dynamic Format Info */}
          <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-6">
            <div>
              <h3 className="ny-display text-2xl font-bold leading-snug text-[#133128] sm:text-3xl">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#56635D] sm:text-base">
                {active.painPoint}
              </p>

              <div className="mt-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#133128]/65">
                  Про що може звучати пісня:
                </p>
                <ul className="space-y-2.5">
                  {active.songIdeas.map((idea, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm font-medium leading-relaxed text-[#1B2420] sm:text-[15px]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#133128]/10 text-[#133128]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#C99A49]/30 bg-[#F2ECE2]/70 p-4 text-xs leading-relaxed text-[#1B2420]/85 sm:text-sm">
              <p className="font-bold text-[#133128]">
                {selectedFormat === "sound"
                  ? "Обрано: Звукова книжка · 899 грн"
                  : "Обрано: Паперова з QR · 249 грн"}
              </p>
              <p className="mt-1">
                {selectedFormat === "sound"
                  ? "Щільна складана листівка-книжка з кнопкою Play усередині — грає наживо без телефону. Ідеально під ялинку батькам або коханій людині."
                  : "Преміальний картон формату A6: твоя обкладинка на лицьовій та QR-код на святкову сторінку з піснею на звороті."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
