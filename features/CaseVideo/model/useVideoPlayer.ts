import { RefObject, useCallback, useRef, useState } from "react";

export function useVideoPlayer(onPlay?: () => void, onPause?: () => void) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = useCallback(() => {
    setIsPlaying(true);
    onPlay?.();

    if (videoRef.current) {
      videoRef.current.play();
    }
  }, [onPlay]);

  const handlePause = useCallback(() => {
    setIsPlaying(false);
    onPause?.();

    if (videoRef.current) {
      videoRef.current.pause();
    }
  }, [onPause]);

  return {
    videoRef,
    isPlaying,
    setIsPlaying,
    handlePlay,
    handlePause,
  };
}
