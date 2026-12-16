import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FastForward,
  Pause,
  Play,
  QrCode,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  NEW_YEAR_VIDEO_CASES,
  VIDEO_CASE_CATEGORIES,
  type NewYearVideoCase,
  type VideoCaseCategory,
} from "@/data/newYearData";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import { useReelsHoldSpeed } from "@/hooks/use-reels-hold-speed";
import { posthog } from "@/providers/PostHogProvider";

interface NewYearVideoCasesProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

export function NewYearVideoCases({ onModalStateChange }: NewYearVideoCasesProps) {
  const { openOrderDialog } = useOrderDialog();
  const [activeCategory, setActiveCategory] = useState<VideoCaseCategory>("all");
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  const filteredCases =
    activeCategory === "all"
      ? NEW_YEAR_VIDEO_CASES
      : NEW_YEAR_VIDEO_CASES.filter((item) => item.category === activeCategory);

  const openVideoModal = (index: number) => {
    const item = filteredCases[index];
    setActiveVideoIndex(index);
    onModalStateChange?.(true);
    if (item) {
      posthog.capture("new_year_video_case_opened", {
        case_id: item.id,
        category: item.category,
        format: item.format,
      });
    }
  };

  const closeVideoModal = () => {
    setActiveVideoIndex(null);
    onModalStateChange?.(false);
  };

  const handleOrderFromVideo = (item: NewYearVideoCase) => {
    closeVideoModal();
    const source =
      item.format === "sound"
        ? `new-year-video-sound-${item.id}`
        : `new-year-video-qr-${item.id}`;
    openOrderDialog(source, "Хочу таку ж листівку");
  };

  return (
    <section id="video-cases" className="scroll-mt-14 bg-[#FAF7F2] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B8293D]">
              Живі відеокейси
            </p>
            <h2 className="ny-display text-3xl font-bold leading-[1.08] text-[#133128] sm:text-5xl">
              Як люди реагують, коли чують пісню про себе
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#56635D] sm:text-right">
            Натисни на будь-яке відео, щоб подивитись зі звуком на повний екран — саме такі емоції
            дарує Листосик.
          </p>
        </div>

        {/* Mobile-friendly scrollable category filter chips */}
        <div
          className="ny-no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-8 sm:flex-wrap sm:px-0"
          role="tablist"
          aria-label="Фільтр відеокейсів"
        >
          {VIDEO_CASE_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  isActive
                    ? "bg-[#133128] text-[#FAF7F2] shadow-sm"
                    : "border border-[#133128]/15 bg-white text-[#1B2420]/75 hover:border-[#133128]/35"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Mobile: Horizontal Reels Snap Carousel (peek next card). Desktop: 4-col Vertical Grid */}
        <div className="ny-no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-3 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {filteredCases.map((item, idx) => (
            <article
              key={item.id}
              className="group relative flex w-[74vw] max-w-[288px] shrink-0 snap-start flex-col lg:w-auto lg:max-w-none"
            >
              <button
                id={`ny-video-card-${item.id}`}
                type="button"
                onClick={() => openVideoModal(idx)}
                className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.75rem] bg-[#133128] text-left shadow-lg shadow-[#133128]/15 ring-1 ring-[#133128]/10 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8293D]"
                aria-label={`Дивитись відеокейс: ${item.title}`}
              >
                {/* Vertical Poster Frame */}
                <img
                  src={item.posterSrc}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />

                {/* Top gradient & metadata */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/65 via-black/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-black/45 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                    {item.recipientBadge}
                  </span>
                  <span className="rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-white/90 backdrop-blur-md">
                    {item.duration}
                  </span>
                </div>

                {/* Tactile Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/45 bg-black/35 text-white shadow-xl backdrop-blur-md transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
                    <Play className="ml-1 h-7 w-7 fill-white" />
                  </span>
                </div>

                {/* Bottom Scrim + Story Overlay */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0B1D17] via-[#0B1D17]/80 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-[#E8D2A6] backdrop-blur-sm">
                    {item.format === "sound" ? (
                      <>
                        <Volume2 className="h-3 w-3" />
                        <span>Звукова · 899 грн</span>
                      </>
                    ) : (
                      <>
                        <QrCode className="h-3 w-3" />
                        <span>QR-листівка · 249 грн</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-base font-bold leading-snug text-white">{item.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80">
                    {item.quote}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>

        {/* Subtle swipe hint for mobile users */}
        <div className="mt-3 flex items-center justify-between text-xs text-[#56635D] lg:hidden">
          <span>Гортай відео вбік →</span>
          <span className="font-semibold text-[#133128]">{filteredCases.length} відео</span>
        </div>
      </div>

      {/* Reels-style Fullscreen Video Modal Player */}
      {activeVideoIndex !== null && filteredCases[activeVideoIndex] && (
        <ReelsVideoModal
          items={filteredCases}
          currentIndex={activeVideoIndex}
          onChangeIndex={setActiveVideoIndex}
          onClose={closeVideoModal}
          onOrder={handleOrderFromVideo}
        />
      )}
    </section>
  );
}

interface ReelsVideoModalProps {
  items: NewYearVideoCase[];
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
  onOrder: (item: NewYearVideoCase) => void;
}

function ReelsVideoModal({
  items,
  currentIndex,
  onChangeIndex,
  onClose,
  onOrder,
}: ReelsVideoModalProps) {
  const item = items[currentIndex];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const isMutedRef = useRef(false);
  const [progress, setProgress] = useState(0);

  // Lock body scroll & support keyboard Escape / arrows
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && currentIndex < items.length - 1) {
        onChangeIndex(currentIndex + 1);
      }
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        onChangeIndex(currentIndex - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, items.length, onChangeIndex, onClose]);

  const togglePlayPause = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPaused(false)).catch(() => {});
    } else {
      el.pause();
      setIsPaused(true);
    }
  };

  const { isFastForwarding, resetSpeed, holdHandlers } = useReelsHoldSpeed({
    videoRef,
    onTap: togglePlayPause,
    onAutoResume: () => setIsPaused(false),
  });

  // Reset & autoplay whenever active case changes
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    resetSpeed();
    setProgress(0);
    setIsPaused(false);
    el.currentTime = 0;
    el.playbackRate = 1;
    el.muted = isMutedRef.current;
    el.play().catch(() => {
      // Fallback for strict mobile autoplay policies: mute and retry
      el.muted = true;
      isMutedRef.current = true;
      setIsMuted(true);
      el.play().catch(() => setIsPaused(true));
    });
  }, [item.id, resetSpeed]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
  };

  const goPrev = () => {
    if (currentIndex > 0) onChangeIndex(currentIndex - 1);
  };

  const goNext = () => {
    if (currentIndex < items.length - 1) {
      onChangeIndex(currentIndex + 1);
    } else {
      onChangeIndex(0);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Відеокейс: ${item.title}`}
      onClick={onClose}
    >
      {/* Desktop Prev Arrow */}
      {currentIndex > 0 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Попереднє відео"
          className="mr-4 hidden h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:flex"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}

      {/* Vertical 9:16 Reels Frame */}
      <div
        className="relative flex h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden bg-black sm:h-[88vh] sm:max-h-[820px] sm:rounded-[2rem] sm:ring-1 sm:ring-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Story Progress Bars */}
        <div className="absolute left-3 right-3 top-3 z-20 flex gap-1.5">
          {items.map((entry, i) => (
            <div
              key={entry.id}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"
            >
              <div
                className="h-full rounded-full bg-white transition-all duration-100"
                style={{
                  width:
                    i < currentIndex
                      ? "100%"
                      : i === currentIndex
                        ? `${progress}%`
                        : "0%",
                }}
              />
            </div>
          ))}
        </div>

        {/* Top Controls Bar */}
        <div className="absolute left-3 right-3 top-6 z-20 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 backdrop-blur-md">
            <span className="text-xs font-bold text-[#E8D2A6]">{item.recipientBadge}</span>
            <span className="text-[11px] text-white/75">· {item.authorLabel}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Увімкнути звук" : "Вимкнути звук"}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-black/65"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрити відео"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-black/65"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Video Element — tap to pause/play, hold for 2x speed */}
        <div
          className="relative flex-1 cursor-pointer select-none bg-black"
          style={{ WebkitTouchCallout: "none", WebkitUserSelect: "none", touchAction: "none" }}
          {...holdHandlers}
        >
          <video
            ref={videoRef}
            key={item.id}
            src={item.videoSrc}
            poster={item.posterSrc}
            playsInline
            preload="auto"
            onTimeUpdate={(e) => {
              const vid = e.currentTarget;
              if (vid.duration && Number.isFinite(vid.duration)) {
                setProgress((vid.currentTime / vid.duration) * 100);
              }
            }}
            onEnded={goNext}
            className="pointer-events-none h-full w-full object-cover"
          />

          {isFastForwarding && (
            <div
              data-testid="reels-speed-indicator"
              className="pointer-events-none absolute left-1/2 top-[4.75rem] z-20 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/65 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-white shadow-lg backdrop-blur-md"
            >
              <FastForward className="h-3.5 w-3.5 fill-white" />
              <span>2×</span>
            </div>
          )}

          {isPaused && !isFastForwarding && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md">
                <Play className="ml-1 h-7 w-7 fill-white" />
              </span>
            </div>
          )}
        </div>

        {/* Bottom Conversion Overlay */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/85 to-transparent px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-14">
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/80">{item.quote}</p>
            </div>
            {/* Mobile quick prev/next switcher */}
            <div className="flex shrink-0 items-center gap-1.5 sm:hidden">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIndex === 0}
                aria-label="Попереднє"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Наступне"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            id="ny-modal-order-cta"
            type="button"
            onClick={() => onOrder(item)}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#B8293D] px-5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#9C1F31] active:scale-[0.98]"
          >
            <span>
              Хочу таку ж листівку · {item.format === "sound" ? "899 грн" : "249 грн"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={togglePlayPause}
            className="sr-only"
          >
            {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Desktop Next Arrow */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        aria-label="Наступне відео"
        className="ml-4 hidden h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:flex"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
