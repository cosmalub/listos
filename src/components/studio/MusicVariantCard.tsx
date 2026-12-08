import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, RotateCcw, RotateCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MusicVariant {
  id: string;
  title: string;
  description: string;
  audioUrl?: string;
  duration?: number;
  style: string;
}

interface MusicVariantCardProps {
  variant: MusicVariant;
  isSelected: boolean;
  onSelect: () => void;
}

const WAVEFORM_HEIGHTS = [12, 22, 16, 26, 20, 28, 14, 18];
const PLAY_EVENT_NAME = 'listos-music-variant-play';

export const MusicVariantCard: React.FC<MusicVariantCardProps> = ({
  variant,
  isSelected,
  onSelect
}) => {
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const isSeekingRef = React.useRef(false);
  const seekReleaseTimerRef = React.useRef<number | null>(null);
  const pendingSeekRef = React.useRef<number | null>(null);

  const initialDuration =
    variant.duration && Number.isFinite(variant.duration) && variant.duration > 0
      ? variant.duration
      : 0;

  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [realDuration, setRealDuration] = React.useState(initialDuration);

  // Sync fallback duration when variant changes
  React.useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    pendingSeekRef.current = null;
    isSeekingRef.current = false;
    setRealDuration(
      variant.duration && Number.isFinite(variant.duration) && variant.duration > 0
        ? variant.duration
        : 0
    );
  }, [variant.id, variant.audioUrl, variant.duration]);

  // Pause this card if another variant starts playing
  React.useEffect(() => {
    const handleOtherPlay = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail !== variant.id && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };

    window.addEventListener(PLAY_EVENT_NAME, handleOtherPlay);
    return () => {
      window.removeEventListener(PLAY_EVENT_NAME, handleOtherPlay);
    };
  }, [variant.id]);

  // Cleanup timer and pause on unmount
  React.useEffect(() => {
    return () => {
      if (seekReleaseTimerRef.current !== null) {
        window.clearTimeout(seekReleaseTimerRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const syncDurationFromAudio = (el: HTMLAudioElement) => {
    if (Number.isFinite(el.duration) && el.duration > 0) {
      setRealDuration(el.duration);
    }
  };

  const applyPendingSeek = (el: HTMLAudioElement) => {
    if (pendingSeekRef.current === null) return;
    if (el.readyState < 1) return;

    const maxDur =
      Number.isFinite(el.duration) && el.duration > 0 ? el.duration : realDuration;
    const clamped = Math.max(0, maxDur > 0 ? Math.min(pendingSeekRef.current, maxDur) : pendingSeekRef.current);

    try {
      el.currentTime = clamped;
      setCurrentTime(clamped);
      pendingSeekRef.current = null;
    } catch (err) {
      console.warn('🎵 Deferred seek failed, will retry on canplay:', err);
    }
  };

  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    const el = e.currentTarget;
    syncDurationFromAudio(el);
    applyPendingSeek(el);
  };

  const handleDurationChange = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    syncDurationFromAudio(e.currentTarget);
  };

  const handleCanPlay = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    const el = e.currentTarget;
    syncDurationFromAudio(el);
    applyPendingSeek(el);
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    const el = e.currentTarget;
    syncDurationFromAudio(el);
    if (!isSeekingRef.current && pendingSeekRef.current === null) {
      setCurrentTime(el.currentTime);
    }
  };

  const handleSeeked = () => {
    if (seekReleaseTimerRef.current !== null) {
      window.clearTimeout(seekReleaseTimerRef.current);
      seekReleaseTimerRef.current = null;
    }
    isSeekingRef.current = false;
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    pendingSeekRef.current = null;
  };

  const handleError = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    console.error('🎵 Audio playback error:', e.currentTarget.error);
    setIsPlaying(false);
  };

  const seekTo = (targetSeconds: number) => {
    const el = audioRef.current;
    const maxDur =
      el && Number.isFinite(el.duration) && el.duration > 0 ? el.duration : realDuration;
    const clamped = Math.max(0, maxDur > 0 ? Math.min(targetSeconds, maxDur) : targetSeconds);

    setCurrentTime(clamped);

    if (!el) return;

    // On iOS Safari, setting currentTime before HAVE_METADATA is ignored.
    // Queue pending seek and trigger load() so it applies as soon as metadata arrives.
    if (el.readyState < 1) {
      pendingSeekRef.current = clamped;
      el.load();
      isSeekingRef.current = false;
      return;
    }

    try {
      pendingSeekRef.current = null;
      el.currentTime = clamped;
    } catch (err) {
      console.warn('🎵 Direct seek failed, queueing pending seek:', err);
      pendingSeekRef.current = clamped;
    }

    if (seekReleaseTimerRef.current !== null) {
      window.clearTimeout(seekReleaseTimerRef.current);
    }
    seekReleaseTimerRef.current = window.setTimeout(() => {
      isSeekingRef.current = false;
      seekReleaseTimerRef.current = null;
    }, 350);
  };

  const handlePlayPause = async () => {
    const el = audioRef.current;
    if (!el || !variant.audioUrl) {
      return;
    }

    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      return;
    }

    window.dispatchEvent(new CustomEvent(PLAY_EVENT_NAME, { detail: variant.id }));

    try {
      applyPendingSeek(el);
      await el.play();
      setIsPlaying(true);
      syncDurationFromAudio(el);
      applyPendingSeek(el);
    } catch (error) {
      console.error('🎵 Failed to play audio:', error);
      setIsPlaying(false);
    }
  };

  const handleSliderChange = (values: number[]) => {
    if (values.length === 0) return;
    isSeekingRef.current = true;
    setCurrentTime(values[0]);
  };

  const handleSliderCommit = (values: number[]) => {
    if (values.length === 0) return;
    seekTo(values[0]);
  };

  const handleSkip = (deltaSeconds: number) => {
    isSeekingRef.current = true;
    seekTo(currentTime + deltaSeconds);
  };

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const canSeek = Boolean(variant.audioUrl) && realDuration > 0;

  return (
    <Card
      className={cn(
        "transition-all duration-300 hover:shadow-lg group",
        isSelected
          ? "ring-2 ring-primary bg-primary/5 border-primary"
          : "hover:border-primary/50"
      )}
    >
      <CardHeader className="pb-3">
        <div className="text-center space-y-1">
          <CardTitle className="text-lg">{variant.title}</CardTitle>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed text-center">
          {variant.description}
        </p>

        {/* Native DOM audio element for reliable iOS Safari & Android playback/seeking */}
        {variant.audioUrl && (
          <audio
            ref={audioRef}
            src={variant.audioUrl}
            preload="metadata"
            onLoadedMetadata={handleLoadedMetadata}
            onDurationChange={handleDurationChange}
            onCanPlay={handleCanPlay}
            onTimeUpdate={handleTimeUpdate}
            onSeeked={handleSeeked}
            onEnded={handleEnded}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
            onError={handleError}
          />
        )}

        {/* Audio Player */}
        <div className="bg-secondary/20 rounded-lg p-3 sm:p-4 space-y-3">
          {/* Transport Controls: -10s / Play-Pause / +10s */}
          <div className="flex items-center justify-center gap-3">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={!canSeek}
              onClick={(e) => {
                e.stopPropagation();
                handleSkip(-10);
              }}
              aria-label="Назад на 10 секунд"
              className="h-9 px-2.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-1" />
              10с
            </Button>

            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={!variant.audioUrl}
              onClick={(e) => {
                e.stopPropagation();
                handlePlayPause();
              }}
              aria-label={isPlaying ? 'Пауза' : 'Відтворити'}
              className="h-10 w-10 rounded-full p-0"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 ml-0.5" />
              )}
            </Button>

            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={!canSeek}
              onClick={(e) => {
                e.stopPropagation();
                handleSkip(10);
              }}
              aria-label="Вперед на 10 секунд"
              className="h-9 px-2.5 text-xs text-muted-foreground hover:text-foreground"
            >
              10с
              <RotateCw className="h-3.5 w-3.5 ml-1" />
            </Button>
          </div>

          {/* Waveform Visualization */}
          <div className="flex items-center justify-center space-x-1 h-8">
            {WAVEFORM_HEIGHTS.map((height, i) => (
              <div
                key={i}
                className={cn(
                  "bg-primary/40 rounded-full transition-all duration-300 w-1.5",
                  isPlaying ? "animate-pulse bg-primary/70" : ""
                )}
                style={{
                  height: isPlaying ? `${height}px` : '8px',
                  animationDelay: `${i * 0.15}s`
                }}
              />
            ))}
          </div>

          {/* Time Display and Touch-Friendly Progress Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
              <span>{formatTime(currentTime)}</span>
              <span>{realDuration > 0 ? formatTime(realDuration) : '--:--'}</span>
            </div>
            <div
              className="touch-none select-none"
              onClick={(e) => e.stopPropagation()}
              onPointerCancel={() => {
                isSeekingRef.current = false;
              }}
              onTouchCancel={() => {
                isSeekingRef.current = false;
              }}
            >
              <Slider
                value={[Math.min(currentTime, realDuration || 0)]}
                min={0}
                max={realDuration > 0 ? realDuration : 1}
                step={0.5}
                disabled={!canSeek}
                onValueChange={handleSliderChange}
                onValueCommit={handleSliderCommit}
                aria-label="Перемотка пісні"
                className="cursor-pointer py-3"
              />
            </div>
          </div>
        </div>

        {/* Selection Button */}
        <Button
          variant={isSelected ? "default" : "outline"}
          className="w-full mt-2"
          onClick={onSelect}
        >
          {isSelected ? "✓ Обрано" : "Обрати цей варіант"}
        </Button>
      </CardContent>
    </Card>
  );
};