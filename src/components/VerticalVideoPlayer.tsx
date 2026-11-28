"use client";

import React, { useRef, useState, useEffect } from "react";
import { Series, Episode } from "@/data/seriesData";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  List,
  Heart,
  MessageCircle,
  Share2,
  ChevronDown,
  ChevronUp,
  Lock,
  Sparkles
} from "lucide-react";

interface VerticalVideoPlayerProps {
  series: Series;
  currentEpisode: Episode;
  isVip: boolean;
  onNextEpisode: () => void;
  onPrevEpisode: () => void;
  onOpenEpisodeDrawer: () => void;
  onTriggerPaywall: () => void;
}

export const VerticalVideoPlayer: React.FC<VerticalVideoPlayerProps> = ({
  series,
  currentEpisode,
  isVip,
  onNextEpisode,
  onPrevEpisode,
  onOpenEpisodeDrawer,
  onTriggerPaywall
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [likes, setLikes] = useState(4820);
  const [hasLiked, setHasLiked] = useState(false);
  const [progress, setProgress] = useState(0);

  const isLocked = !currentEpisode.isFree && !isVip;

  useEffect(() => {
    if (isLocked) {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      setIsPlaying(false);
      onTriggerPaywall();
    } else {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
            })
            .catch(() => {
              // If unmuted autoplay is rejected by browser policy, mute and retry
              if (videoRef.current) {
                videoRef.current.muted = true;
                setIsMuted(true);
                videoRef.current
                  .play()
                  .then(() => setIsPlaying(true))
                  .catch(() => setIsPlaying(false));
              }
            });
        }
      }
    }
  }, [currentEpisode.id, isLocked]);

  const togglePlay = () => {
    if (isLocked) {
      onTriggerPaywall();
      return;
    }
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleVideoEnded = () => {
    onNextEpisode();
  };

  const handleLike = () => {
    if (hasLiked) {
      setLikes(likes - 1);
      setHasLiked(false);
    } else {
      setLikes(likes + 1);
      setHasLiked(true);
    }
  };

  return (
    <div className="relative w-full max-w-[420px] aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 select-none mx-auto flex flex-col justify-between">
      {/* Background Video */}
      <video
        ref={videoRef}
        src={currentEpisode.videoUrl}
        poster={currentEpisode.thumbnail}
        autoPlay
        playsInline
        preload="auto"
        loop={false}
        muted={isMuted}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleVideoEnded}
        onError={() => {
          console.warn("Video failed to play, displaying poster fallback.");
          setIsPlaying(false);
        }}
        onClick={togglePlay}
        className="absolute inset-0 w-full h-full object-cover cursor-pointer"
      />

      {/* Dark gradient overlays */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none z-10" />

      {/* Top Info Bar */}
      <div className="relative z-20 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-600/90 text-white shadow">
            Ep {currentEpisode.number} / {series.totalEpisodes}
          </span>
          {currentEpisode.isFree ? (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/80 text-white">
              FREE
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-500/90 text-black flex items-center gap-1">
              <Lock className="w-2.5 h-2.5" /> VIP
            </span>
          )}
        </div>

        {/* Audio Mute & Episode Drawer button */}
        <div className="flex items-center gap-2">
          {isMuted && !isLocked && (
            <button
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.muted = false;
                  setIsMuted(false);
                }
              }}
              className="px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center gap-1 shadow animate-pulse"
            >
              <VolumeX className="w-3 h-3" />
              <span>Tap for Sound</span>
            </button>
          )}
          <button
            onClick={() => {
              const newMuted = !isMuted;
              if (videoRef.current) {
                videoRef.current.muted = newMuted;
              }
              setIsMuted(newMuted);
            }}
            className="p-2 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/80 transition"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-amber-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
          <button
            onClick={onOpenEpisodeDrawer}
            className="p-2 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/80 transition flex items-center gap-1 text-xs font-semibold px-3"
          >
            <List className="w-4 h-4" />
            <span>Episodes</span>
          </button>
        </div>
      </div>

      {/* Locked Overlay if Episode > 5 and not VIP */}
      {isLocked && (
        <div className="absolute inset-0 z-30 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center text-white">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center shadow-xl shadow-red-600/30 mb-4 animate-bounce">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-black mb-1">Episode {currentEpisode.number} is Locked</h3>
          <p className="text-xs text-zinc-300 max-w-xs mb-5">
            First 5 episodes are free! Unlock all 100 episodes of "{series.title}" with a 7-day trial for just ₹2, then ₹79/month.
          </p>
          <button
            onClick={onTriggerPaywall}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 text-white font-extrabold text-sm shadow-lg shadow-red-600/30 transform hover:scale-105 active:scale-95 transition"
          >
            Start 7-Day Trial for ₹2
          </button>
        </div>
      )}

      {/* Floating Center Pause indicator */}
      {!isPlaying && !isLocked && (
        <div
          onClick={togglePlay}
          className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer bg-black/20"
        >
          <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white shadow-xl">
            <Play className="w-8 h-8 fill-white ml-1" />
          </div>
        </div>
      )}

      {/* Right Action Rail (TikTok style) */}
      <div className="absolute right-3 bottom-24 z-20 flex flex-col items-center gap-4">
        {/* Like */}
        <button
          onClick={handleLike}
          className="flex flex-col items-center gap-1 text-white group"
        >
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md transition ${
              hasLiked ? "bg-red-600 text-white" : "bg-black/50 text-white hover:bg-black/70"
            }`}
          >
            <Heart className={`w-5 h-5 ${hasLiked ? "fill-white" : ""}`} />
          </div>
          <span className="text-[11px] font-semibold">{likes}</span>
        </button>

        {/* Episodes Drawer */}
        <button
          onClick={onOpenEpisodeDrawer}
          className="flex flex-col items-center gap-1 text-white"
        >
          <div className="w-11 h-11 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center backdrop-blur-md transition">
            <List className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">100 Parts</span>
        </button>

        {/* Share */}
        <button
          onClick={() => {
            navigator.clipboard?.writeText(window.location.href);
            alert("Episode link copied! Share with friends.");
          }}
          className="flex flex-col items-center gap-1 text-white"
        >
          <div className="w-11 h-11 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center backdrop-blur-md transition">
            <Share2 className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">Share</span>
        </button>

        {/* Up / Down Navigation */}
        <div className="flex flex-col gap-1 mt-2">
          <button
            onClick={onPrevEpisode}
            disabled={currentEpisode.number === 1}
            className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center text-white disabled:opacity-30"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
          <button
            onClick={onNextEpisode}
            disabled={currentEpisode.number === series.totalEpisodes}
            className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center text-white disabled:opacity-30"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom Subtitles & Series Info */}
      <div className="relative z-20 p-4 pb-2 text-white">
        {/* Dynamic AI Subtitles Overlay */}
        <div className="mb-3 bg-black/60 backdrop-blur-sm border border-yellow-500/30 px-3 py-1.5 rounded-lg max-w-[85%]">
          <span className="text-yellow-400 font-extrabold text-xs tracking-wide">
            "Three years I gave you my heart. Today you divorce me, but tomorrow you will beg!"
          </span>
        </div>

        <h3 className="font-extrabold text-base tracking-tight leading-tight mb-1">
          {series.title}
        </h3>
        <p className="text-xs text-zinc-300 font-medium line-clamp-2 max-w-[85%]">
          {currentEpisode.hook}
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden mt-3">
          <div
            className="bg-gradient-to-r from-red-600 to-amber-500 h-full transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
