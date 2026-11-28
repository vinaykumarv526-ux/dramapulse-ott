"use client";

import React from "react";
import { Episode } from "@/data/seriesData";
import { Lock, Play, X, CheckCircle2 } from "lucide-react";

interface EpisodeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  episodes: Episode[];
  currentEpisodeId: number;
  onSelectEpisode: (episode: Episode) => void;
  isVip: boolean;
}

export const EpisodeDrawer: React.FC<EpisodeDrawerProps> = ({
  isOpen,
  onClose,
  episodes,
  currentEpisodeId,
  onSelectEpisode,
  isVip
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm sm:max-w-md bg-zinc-950 border-l border-zinc-800 h-full flex flex-col text-white shadow-2xl">
        {/* Drawer Header */}
        <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-base">Select Episode (1 - 100)</h3>
            <p className="text-zinc-400 text-xs">
              Episodes 1 - 5 are Free • Episodes 6 - 100 VIP
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Episode List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {episodes.map((ep) => {
            const isUnlocked = ep.isFree || isVip;
            const isPlaying = ep.id === currentEpisodeId;

            return (
              <button
                key={ep.id}
                onClick={() => {
                  onSelectEpisode(ep);
                  onClose();
                }}
                className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between gap-3 ${
                  isPlaying
                    ? "bg-red-950/40 border-red-500/80 text-white"
                    : isUnlocked
                    ? "bg-zinc-900/60 border-zinc-800 hover:bg-zinc-800/80 text-zinc-300"
                    : "bg-zinc-950/60 border-zinc-800/60 hover:bg-zinc-900/40 text-zinc-500"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                      isPlaying
                        ? "bg-red-600 text-white animate-pulse"
                        : isUnlocked
                        ? "bg-zinc-800 text-zinc-200"
                        : "bg-zinc-900 text-zinc-600"
                    }`}
                  >
                    {ep.number}
                  </div>
                  <div>
                    <div className="font-semibold text-xs flex items-center gap-2">
                      <span>{ep.title}</span>
                      {ep.isFree && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          FREE
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-zinc-500">{ep.duration}</span>
                  </div>
                </div>

                <div className="flex items-center">
                  {isPlaying ? (
                    <Play className="w-4 h-4 text-red-500 fill-red-500" />
                  ) : isUnlocked ? (
                    <Play className="w-4 h-4 text-zinc-400 hover:text-white" />
                  ) : (
                    <div className="flex items-center gap-1 text-[11px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                      <Lock className="w-3 h-3" />
                      <span>₹2</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
