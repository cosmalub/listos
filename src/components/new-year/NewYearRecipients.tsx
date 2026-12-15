import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Music2, Pause, Play, Volume2 } from "lucide-react";
import { NEW_YEAR_RECIPIENTS } from "@/data/newYearData";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

export function NewYearRecipients() {
  const { openOrderDialog } = useOrderDialog();
  const [selectedId, setSelectedId] = useState(NEW_YEAR_RECIPIENTS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const active =
    NEW_YEAR_RECIPIENTS.find((r) => r.id === selectedId) ?? NEW_YEAR_RECIPIENTS[0];

  // Stop and reset audio cleanly whenever the user switches recipient tab
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setProgress(0);
  }, [active.id]);

  // Clean up audio on unmount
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

  const handleCta = () => {
    const source =
      active.recommendedFormat === "sound"
        ? `new-year-recipient-sound-${active.id}`
        : `new-year-recipient-qr-${active.id}`;
    openOrderDialog(source, active.ctaLabel);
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
        <div className="mb-6 max-w-2xl sm:mb-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B8293D]">
            Кому ти готуєш подарунок?
          </p>
          <h2 className="ny-display text-3xl font-bold leading-[1.08] text-[#133128] sm:text-5xl">
            Обери близьку людину — і послухай, якою може бути пісня
          </h2>
        </div>

        {/* Scrollable Recipient Tabs (Mobile Thumb-Friendly) */}
        <div
          className="ny-no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-8 sm:flex-wrap sm:px-0"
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
        <div className="grid grid-cols-1 gap-6 rounded-[2rem] border border-[#133128]/10 bg-[#FAF7F2] p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* Left: Emotional Insight + Song Angles */}
          <div className="flex flex-col justify-between lg:col-span-6">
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
              <span className="font-bold text-[#133128]">Порада формату: </span>
              {active.recommendedNote}
            </div>
          </div>

          {/* Right: Postcard Photo Preview + Interactive Audio Player + Lyrics + CTA */}
          <div className="flex flex-col overflow-hidden rounded-3xl bg-[#133128] text-[#FAF7F2] shadow-lg lg:col-span-6">
            {/* Tactile Postcard Example Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D231C]">
              <img
                src={active.postcardImage}
                alt={`Приклад новорічної листівки: ${active.label}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#133128] via-[#133128]/40 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0D231C]/85 px-3 py-1 text-[11px] font-bold text-[#E8D2A6] backdrop-blur-md border border-[#E8D2A6]/25">
                {active.postcardStyleLabel}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                {/* Embedded Audio Preview Bar */}
                <div className="mb-5 flex items-center gap-3 rounded-2xl border border-[#E8D2A6]/20 bg-[#0D231C]/80 p-3">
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
                      <p className="truncate text-xs font-bold text-[#FAF7F2] sm:text-sm">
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

                <blockquote className="ny-display space-y-1 text-[1.28rem] italic leading-snug text-[#FAF7F2] sm:text-[1.45rem]">
                  {active.sampleChorus.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </blockquote>
              </div>

              <button
                id="ny-recipient-cta"
                type="button"
                onClick={handleCta}
                className="mt-5 flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#B8293D] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#9C1F31] active:scale-[0.98] sm:text-base"
              >
                <span>{active.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
