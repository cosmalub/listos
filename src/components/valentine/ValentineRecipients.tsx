import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Music2, Pause, Play, QrCode, Volume2 } from "lucide-react";
import { VALENTINE_RECIPIENTS } from "@/data/valentineData";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import type { ValentineProductFormat } from "@/pages/ValentineNew";
import soundPostcardButtonImg from "@/assets/sound-postcard-button.jpg";
import postcardScanImg from "@/assets/postcard-scan.png";

interface ValentineRecipientsProps {
  selectedFormat: ValentineProductFormat;
  onSelectFormat: (format: ValentineProductFormat) => void;
}

export function ValentineRecipients({
  selectedFormat,
  onSelectFormat,
}: ValentineRecipientsProps) {
  const { openOrderDialog } = useOrderDialog();
  const [selectedId, setSelectedId] = useState(VALENTINE_RECIPIENTS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const active =
    VALENTINE_RECIPIENTS.find((r) => r.id === selectedId) ?? VALENTINE_RECIPIENTS[0];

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
        ? `valentine-recipient-sound-${active.id}`
        : `valentine-recipient-qr-${active.id}`;
    openOrderDialog(source, ctaText);
  };

  return (
    <section id="for-whom" className="scroll-mt-14 bg-[#F6EBE8] py-12 sm:py-20 val-grain">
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
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C8284B]">
            Для кого ти готуєш валентинку?
          </p>
          <h2 className="val-display text-3xl font-bold leading-[1.08] text-[#3B1020] sm:text-5xl">
            Обери вашу історію — і послухай, як вона може звучати
          </h2>
        </div>

        {/* Scrollable Recipient Tabs */}
        <div
          className="val-no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-7 sm:flex-wrap sm:px-0"
          role="tablist"
          aria-label="Отримувач валентинки"
        >
          {VALENTINE_RECIPIENTS.map((recipient) => {
            const isSelected = recipient.id === active.id;
            return (
              <button
                key={recipient.id}
                id={`val-recipient-tab-${recipient.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(recipient.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-all ${
                  isSelected
                    ? "bg-[#3B1020] text-[#FDF8F6] shadow-md shadow-[#3B1020]/15"
                    : "border border-[#3B1020]/15 bg-[#FDF8F6] text-[#26151B]/80 hover:border-[#3B1020]/40"
                }`}
              >
                {recipient.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Content Split Card */}
        <div className="grid grid-cols-1 gap-6 rounded-[2rem] border border-[#3B1020]/10 bg-[#FDF8F6] p-4 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* Right (first on mobile): Format Switcher + Visual + Audio Player + Chorus + CTA */}
          <div className="order-1 flex flex-col overflow-hidden rounded-3xl bg-[#3B1020] text-[#FDF8F6] shadow-lg lg:order-2 lg:col-span-6">
            {/* Symmetric 2-Row Product Type Switcher */}
            <div className="border-b border-[#FDF8F6]/10 bg-[#280914] p-2.5">
              <div
                role="tablist"
                aria-label="Тип фізичної листівки"
                className="grid grid-cols-2 gap-1.5 rounded-2xl bg-white/5 p-1"
              >
                <button
                  id="val-recipient-format-sound"
                  type="button"
                  role="tab"
                  aria-selected={selectedFormat === "sound"}
                  onClick={() => onSelectFormat("sound")}
                  className={`flex flex-col items-center justify-center rounded-xl px-2 py-2 transition-all sm:flex-row sm:gap-1.5 ${
                    selectedFormat === "sound"
                      ? "bg-[#FDF8F6] text-[#3B1020] shadow-sm"
                      : "text-[#FDF8F6]/75 hover:text-[#FDF8F6]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-bold sm:text-[13px]">
                    <Volume2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        selectedFormat === "sound" ? "text-[#C8284B]" : "text-[#F3C9C0]"
                      }`}
                    />
                    <span>Звукова книжка</span>
                  </span>
                  <span
                    className={`whitespace-nowrap text-[11px] font-extrabold sm:text-xs ${
                      selectedFormat === "sound" ? "text-[#C8284B]" : "text-[#F3C9C0]"
                    }`}
                  >
                    899 грн
                  </span>
                </button>

                <button
                  id="val-recipient-format-qr"
                  type="button"
                  role="tab"
                  aria-selected={selectedFormat === "qr"}
                  onClick={() => onSelectFormat("qr")}
                  className={`flex flex-col items-center justify-center rounded-xl px-2 py-2 transition-all sm:flex-row sm:gap-1.5 ${
                    selectedFormat === "qr"
                      ? "bg-[#FDF8F6] text-[#3B1020] shadow-sm"
                      : "text-[#FDF8F6]/75 hover:text-[#FDF8F6]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-bold sm:text-[13px]">
                    <QrCode
                      className={`h-3.5 w-3.5 shrink-0 ${
                        selectedFormat === "qr" ? "text-[#C8284B]" : "text-[#F3C9C0]"
                      }`}
                    />
                    <span>Паперова з QR</span>
                  </span>
                  <span
                    className={`whitespace-nowrap text-[11px] font-extrabold sm:text-xs ${
                      selectedFormat === "qr" ? "text-[#C8284B]" : "text-[#F3C9C0]"
                    }`}
                  >
                    249 грн
                  </span>
                </button>
              </div>
            </div>

            {/* Clean Visual Preview Header + Dual Side-by-Side Images (zero badge overlap) */}
            <div className="bg-[#280914] px-4 pb-5 pt-3 sm:px-6">
              <p className="mb-3 text-center text-[11px] font-semibold tracking-wide text-[#F3C9C0]">
                {selectedFormat === "sound"
                  ? `${active.postcardStyleLabel} + книжка з\u00A0кнопкою\u00A0Play`
                  : `${active.postcardStyleLabel} + паперова картка з\u00A0QR-кодом`}
              </p>

              <div className="grid aspect-[16/10] w-full grid-cols-2 gap-3 sm:aspect-[4/3] sm:gap-4">
                <div className="overflow-hidden rounded-xl shadow-xl ring-1 ring-white/15">
                  <img
                    src={active.postcardImage}
                    alt={`Приклад романтичної обкладинки: ${active.label}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl shadow-xl ring-1 ring-[#F3C9C0]/30">
                  <img
                    src={selectedFormat === "sound" ? soundPostcardButtonImg : postcardScanImg}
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
                <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#F3C9C0]/20 bg-[#280914]/80 p-3">
                  <button
                    id="val-recipient-audio-toggle"
                    type="button"
                    onClick={toggleAudio}
                    aria-label={isPlaying ? "Поставити на паузу" : "Послухати приклад пісні"}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3C9C0] text-[#3B1020] shadow transition-transform hover:scale-105 active:scale-95"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold leading-snug text-[#FDF8F6] sm:text-sm">
                        {active.audioTitle}
                      </p>
                      <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#F3C9C0]" aria-hidden="true" />
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#FDF8F6]/15">
                      <div
                        className="h-full rounded-full bg-[#F3C9C0] transition-all duration-150"
                        style={{ width: `${Math.max(progress, isPlaying ? 5 : 0)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Sample Chorus Snippet */}
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F3C9C0]">
                  <Music2 className="h-3.5 w-3.5" />
                  <span>Приклад рядків у пісні</span>
                </div>

                <blockquote className="val-display space-y-1 text-[1.22rem] italic leading-snug text-[#FDF8F6] sm:text-[1.42rem]">
                  {active.sampleChorus.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </blockquote>
              </div>

              <button
                id="val-recipient-cta"
                type="button"
                onClick={handleCta}
                className="mt-5 flex h-13 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C8284B] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#A81E3C] active:scale-[0.98] sm:text-base"
              >
                <span>{ctaText}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Left: Emotional Insight + Song Angles + Dynamic Format Info */}
          <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-6">
            <div>
              <h3 className="val-display text-2xl font-bold leading-snug text-[#3B1020] sm:text-3xl">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#694F58] sm:text-base">
                {active.painPoint}
              </p>

              <div className="mt-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#3B1020]/65">
                  Про що може звучати ваша пісня:
                </p>
                <ul className="space-y-2.5">
                  {active.songIdeas.map((idea, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm font-medium leading-relaxed text-[#26151B] sm:text-[15px]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B1020]/10 text-[#3B1020]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#C8284B]/20 bg-[#F6EBE8]/80 p-4 text-xs leading-relaxed text-[#26151B]/85 sm:text-sm">
              <p className="font-bold text-[#3B1020]">
                {selectedFormat === "sound"
                  ? "Обрано: Звукова книжка · 899 грн"
                  : "Обрано: Паперова з QR · 249 грн"}
              </p>
              <p className="mt-1">
                {selectedFormat === "sound"
                  ? "Щільна складана листівка-книжка з кнопкою Play усередині — грає наживо без телефона. Максимальний WOW-ефект на побаченні."
                  : "Преміальний картон формату A6: ваше фото чи ілюстрація на обкладинці та QR-код на романтичну сторінку з піснею на звороті."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
