import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HOLIDAY_VIDEO_CASES, type HolidayVideoCase } from "@/data/holidayVideoCases";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import { MEDIA_PLAY_EVENT } from "./HolidayHero";

function VideoReelCard({ item }: { item: HolidayVideoCase }) {
  const { openOrderDialog } = useOrderDialog();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const handleOtherMedia = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail !== item.id && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener(MEDIA_PLAY_EVENT, handleOtherMedia);
    return () => {
      window.removeEventListener(MEDIA_PLAY_EVENT, handleOtherMedia);
      if (videoRef.current) videoRef.current.pause();
    };
  }, [item.id]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (!el.paused) {
      el.pause();
      setIsPlaying(false);
      return;
    }

    window.dispatchEvent(new CustomEvent(MEDIA_PLAY_EVENT, { detail: item.id }));
    el.muted = isMuted;
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Fallback if mobile browser requires muted start
        el.muted = true;
        setIsMuted(true);
        el.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      });
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const orderSource = item.format === "sound" ? `ny-video-${item.id}-sound` : `ny-video-${item.id}-qr`;

  return (
    <article className="snap-center shrink-0 w-[78vw] max-w-[300px] sm:w-[270px] lg:w-[260px] flex flex-col">
      {/* Vertical 9:16 Reels Frame */}
      <div
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            togglePlay();
          }
        }}
        aria-label={`${isPlaying ? "Пауза" : "Дивитись відео"}: ${item.title}`}
        className="group relative aspect-[9/16] w-full rounded-[1.75rem] overflow-hidden bg-[#182620] border border-[#E2D6C5] shadow-[0_14px_34px_-12px_rgba(20,41,33,0.3)] cursor-pointer select-none"
      >
        <video
          ref={videoRef}
          src={`${item.videoSrc}#t=0.2`}
          poster={item.poster}
          playsInline
          loop
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="w-full h-full object-cover"
        />

        {/* Top gradient + Recipient Badge */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent" />
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#FCF9F4]/95 backdrop-blur-sm text-[#142921] px-3 py-1 text-[11px] font-bold shadow-sm">
            {item.recipientTag}
          </span>

          {isPlaying && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Увімкнути звук" : "Вимкнути звук"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/55 hover:bg-black/75 text-white backdrop-blur-sm transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Center Play Overlay (hidden while playing) */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FCF9F4]/95 text-[#9E2A2B] shadow-xl group-hover:scale-105 transition-transform">
              <Play className="w-7 h-7 fill-current ml-1" />
            </span>
          </div>
        )}

        {/* Subtle Pause indicator on hover while playing */}
        {isPlaying && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm">
              <Pause className="w-5 h-5 fill-current" />
            </span>
          </div>
        )}

        {/* Bottom Caption Overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1A15]/95 via-[#0D1A15]/60 to-transparent pt-14 pb-4 px-4 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EBD099] mb-1">
            {item.formatLabel}
          </p>
          <h3 className="text-base font-bold leading-snug mb-1">
            {item.title}
          </h3>
          <p className="text-xs text-white/85 leading-relaxed line-clamp-2">
            {item.quote}
          </p>
        </div>
      </div>

      {/* Direct Action under each Reel */}
      <button
        type="button"
        onClick={() =>
          openOrderDialog(
            orderSource,
            item.format === "sound" ? "Замовити звукову листівку" : "Створити QR-листівку"
          )
        }
        className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-[#F5EEE2] border border-[#E5DAC8] text-[#142921] py-2.5 px-4 text-xs font-bold shadow-sm transition-colors"
      >
        Хочу таку ж листівку
        <ArrowRight className="w-3.5 h-3.5 text-[#9E2A2B]" />
      </button>
    </article>
  );
}

export function HolidayVideoCasesSection() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollByCards = (direction: -1 | 1) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: direction * 300,
      behavior: "smooth",
    });
  };

  return (
    <section id="video-cases" className="py-14 sm:py-20 bg-[#F7F1E8] border-y border-[#EAE0D0] font-holiday-sans">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="text-center sm:text-left max-w-xl mx-auto sm:mx-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E2A2B] mb-2">
              Живі відео-кейси
            </p>
            <h2 className="font-holiday-serif text-3xl sm:text-4xl font-bold text-[#142921] leading-tight">
              Подивись, як реагують, коли чують свою пісню
            </h2>
            <p className="text-sm sm:text-base text-[#506159] mt-2">
              Натисни на відео, щоб увімкнути звук, або гортай вбік — кожна історія унікальна.
            </p>
          </div>

          {/* Desktop Carousel Arrows */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              aria-label="Попередні відео"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#E2D6C5] text-[#142921] hover:bg-[#EFE7DA] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              aria-label="Наступні відео"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#E2D6C5] text-[#142921] hover:bg-[#EFE7DA] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-bleed horizontal Reels carousel on mobile, aligned container on desktop */}
      <div className="max-w-6xl mx-auto">
        <div
          ref={scrollerRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar px-4 pb-2"
        >
          {HOLIDAY_VIDEO_CASES.map((item) => (
            <VideoReelCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Mobile swipe hint */}
      <p className="mt-4 text-center text-xs font-medium text-[#7A6B57] md:hidden">
        ← Гортай вбік, щоб побачити всі відео →
      </p>
    </section>
  );
}
