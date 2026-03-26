'use client';

import "../style.scss"
import { useVideoPlayer } from "../model/useVideoPlayer";
import { PlayCircleIcon } from "lucide-react";

export const CaseVideo = (
    { 
        videoSrc, 
        onPlay,
        onPause 
    }: 
    { 
        videoSrc: string; 
        onPlay?: () => void; 
        onPause?: () => void; 
    }) => 
{
    const { 
        videoRef, 
        isPlaying, 
        handlePause, 
        handlePlay 
    } = useVideoPlayer(onPlay, onPause);

    return (
        <div className="videoPlayer">
            <video 
                className="videoPlayer__video"
                ref={videoRef}
                preload="metadata"
                playsInline
                onClick={handlePlay}
                onPlay={handlePlay}
                onPause={handlePause}
            >
                <source
                    src={videoSrc}
                    type="video/mp4"
                />
            </video>

            {!isPlaying && (
            <button
                className="videoPlayer__startIcon"
                onClick={handlePlay}
                aria-label="Включить видео"
            >
                <PlayCircleIcon color="red" />
            </button>
            )}
        </div>
    )
}