import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Pause, Play, Quote, Volume2 } from "lucide-react";
import { HOME_SONG_EXAMPLES } from "@/data/homeData";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

export function HomeExamples() {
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

  const handleCta = () => {
    const source =
      active.recommendedFormat === "sound"
        ? `home-example-sound-${active.id}`
        : `home-example-qr-${active.id}`;
    openOrderDialog(source, active.ctaLabel);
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
        <div className="mb-6 max-w-2xl sm:mb-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C93B6B]">
            Реальні приклади пісень
          </p>
          <h2 className="home-display text-3xl font-bold leading-[1.08] text-[#241734] sm:text-5xl">
            Обери ситуацію — і послухай, як звучить готова листівка
          </h2>
        </div>

        {/* Mobile Thumb-Friendly Scrollable Tabs */}
        <div
          className="home-no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-8 sm:flex-wrap sm:px-0"
          role="tablist"
          aria-label="Приклади пісень за приводом"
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
        <div className="grid grid-cols-1 gap-6 rounded-[2rem] border border-[#241734]/10 bg-[#FAF7F4] p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* Right (shown first on mobile so user immediately sees postcard + audio!) */}
          <div className="order-1 flex flex-col overflow-hidden rounded-3xl bg-[#241734] text-[#FAF7F4] shadow-lg lg:order-2 lg:col-span-6">
            {/* Real Postcard Preview */}
            <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#180E25] p-5 sm:p-6">
              <div
                className="pointer-events-none absolute inset-0 opacity-30 blur-2xl"
                style={{ background: "radial-gradient(circle, #C93B6B 0%, transparent 65%)" }}
                aria-hidden="true"
              />
              <img
                src={active.frontImage}
                alt={`Приклад листівки: ${active.songTitle}`}
                loading="lazy"
                className="relative z-10 h-full w-auto max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/15"
              />
              <span className="absolute left-3.5 top-3.5 z-20 rounded-full border border-[#F2C9B6]/25 bg-[#180E25]/85 px-3 py-1 text-[11px] font-bold text-[#F2C9B6] backdrop-blur-md">
                {active.badge}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                {/* Embedded Audio Player for the exact real song */}
                <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#F2C9B6]/20 bg-[#180E25]/85 p-3.5">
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
                      <p className="truncate text-[13px] font-bold text-[#FAF7F4] sm:text-sm">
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
                className="mt-5 flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#C93B6B] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#AD2D58] active:scale-[0.98] sm:text-base"
              >
                <span>{active.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Left: Story + Highlights + Format Tip */}
          <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-6">
            <div>
              <h3 className="home-display text-2xl font-bold leading-snug text-[#241734] sm:text-3xl">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5469] sm:text-base">
                {active.story}
              </p>

              <div className="mt-6">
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
              <span className="font-bold text-[#241734]">Порада формату: </span>
              {active.recommendedNote}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
