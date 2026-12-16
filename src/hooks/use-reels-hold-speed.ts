import { useCallback, useEffect, useRef, useState } from "react";

const HOLD_DELAY_MS = 180;
const FAST_PLAYBACK_RATE = 2;

interface UseReelsHoldSpeedOptions {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  onTap: () => void;
  onAutoResume?: () => void;
}

export function useReelsHoldSpeed({
  videoRef,
  onTap,
  onAutoResume,
}: UseReelsHoldSpeedOptions) {
  const [isFastForwarding, setIsFastForwarding] = useState(false);
  const holdTimerRef = useRef<number | null>(null);
  const didFastForwardRef = useRef(false);
  const isPointerDownRef = useRef(false);

  const clearHoldTimer = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  const stopFastForward = useCallback(() => {
    clearHoldTimer();
    isPointerDownRef.current = false;
    const el = videoRef.current;
    if (el && el.playbackRate !== 1) {
      el.playbackRate = 1;
    }
    setIsFastForwarding(false);
  }, [clearHoldTimer, videoRef]);

  const resetSpeed = useCallback(() => {
    stopFastForward();
    didFastForwardRef.current = false;
  }, [stopFastForward]);

  useEffect(() => {
    const handleBlur = () => resetSpeed();
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("blur", handleBlur);
      clearHoldTimer();
    };
  }, [clearHoldTimer, resetSpeed]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;

      clearHoldTimer();
      isPointerDownRef.current = true;
      didFastForwardRef.current = false;

      holdTimerRef.current = window.setTimeout(() => {
        if (!isPointerDownRef.current) return;
        const el = videoRef.current;
        if (!el) return;

        didFastForwardRef.current = true;
        if (el.paused) {
          el.play().then(() => onAutoResume?.()).catch(() => {});
        }
        el.playbackRate = FAST_PLAYBACK_RATE;
        setIsFastForwarding(true);
      }, HOLD_DELAY_MS);
    },
    [clearHoldTimer, onAutoResume, videoRef],
  );

  const handlePointerEnd = useCallback(() => {
    stopFastForward();
  }, [stopFastForward]);

  const handleClick = useCallback(() => {
    if (didFastForwardRef.current) {
      didFastForwardRef.current = false;
      return;
    }
    onTap();
  }, [onTap]);

  const handleContextMenu = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  return {
    isFastForwarding,
    resetSpeed,
    holdHandlers: {
      onPointerDown: handlePointerDown,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
      onPointerLeave: handlePointerEnd,
      onClick: handleClick,
      onContextMenu: handleContextMenu,
    },
  };
}
