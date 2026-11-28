"use client";

import React, { useState } from "react";
import { sampleSeriesList, Series, Episode } from "@/data/seriesData";
import { Navbar } from "@/components/Navbar";
import { VerticalVideoPlayer } from "@/components/VerticalVideoPlayer";
import { EpisodeDrawer } from "@/components/EpisodeDrawer";
import { PaywallModal } from "@/components/PaywallModal";
import { AIStudioStatus } from "@/components/AIStudioStatus";
import { Footer } from "@/components/Footer";
import { Play, Crown, Sparkles, Star, ChevronRight } from "lucide-react";

export default function Home() {
  const [selectedSeries, setSelectedSeries] = useState<Series>(sampleSeriesList[0]);
  const [currentEpisode, setCurrentEpisode] = useState<Episode>(sampleSeriesList[0].episodes[0]);
  const [isVip, setIsVip] = useState(false);
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const [isEpisodeDrawerOpen, setIsEpisodeDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"watch" | "catalog" | "aistudio">("watch");

  const handleNextEpisode = () => {
    const currentIndex = selectedSeries.episodes.findIndex((e) => e.id === currentEpisode.id);
    if (currentIndex < selectedSeries.episodes.length - 1) {
      const nextEp = selectedSeries.episodes[currentIndex + 1];
      setCurrentEpisode(nextEp);
      if (!nextEp.isFree && !isVip) {
        setIsPaywallOpen(true);
      }
    }
  };

  const handlePrevEpisode = () => {
    const currentIndex = selectedSeries.episodes.findIndex((e) => e.id === currentEpisode.id);
    if (currentIndex > 0) {
      setCurrentEpisode(selectedSeries.episodes[currentIndex - 1]);
    }
  };

  const handleSelectSeries = (series: Series) => {
    setSelectedSeries(series);
    setCurrentEpisode(series.episodes[0]);
    setActiveTab("watch");
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Top Navigation */}
      <Navbar
        isVip={isVip}
        onOpenPaywall={() => setIsPaywallOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-2 sm:p-6">
        {activeTab === "watch" && (
          <div className="w-full max-w-5xl flex flex-col lg:flex-row items-center justify-center gap-8 py-2">
            {/* The Vertical Reel Player */}
            <div className="w-full flex justify-center">
              <VerticalVideoPlayer
                series={selectedSeries}
                currentEpisode={currentEpisode}
                isVip={isVip}
                onNextEpisode={handleNextEpisode}
                onPrevEpisode={handlePrevEpisode}
                onOpenEpisodeDrawer={() => setIsEpisodeDrawerOpen(true)}
                onTriggerPaywall={() => setIsPaywallOpen(true)}
              />
            </div>

            {/* Side Series Info & Episode Quick Strip (Desktop) */}
            <div className="hidden lg:flex flex-col w-96 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                  {selectedSeries.genre}
                </span>
                <span className="text-xs text-zinc-400">
                  ⭐ {selectedSeries.rating} ({selectedSeries.views} views)
                </span>
              </div>

              <h2 className="text-xl font-black tracking-tight">{selectedSeries.title}</h2>
              <p className="text-xs text-zinc-300 leading-relaxed">{selectedSeries.synopsis}</p>

              {/* Free Trial Banner */}
              <div className="bg-red-600/10 border border-red-500/30 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">
                    {selectedSeries.isCompletelyFree ? "⭐ 100% Free Drama (No Paywall)" : "Episodes 1 to 5 are 100% Free"}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {selectedSeries.isCompletelyFree ? "Stream all episodes with zero subscription" : "7-Day VIP Trial for ₹2, then ₹79/mo"}
                  </div>
                </div>
                {!isVip && !selectedSeries.isCompletelyFree && (
                  <button
                    onClick={() => setIsPaywallOpen(true)}
                    className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-amber-500 text-white font-bold text-xs shadow-md shadow-red-600/20"
                  >
                    Try for ₹2
                  </button>
                )}
              </div>

              {/* Cast & Tech Stack */}
              <div>
                <h4 className="text-xs font-semibold text-zinc-400 mb-2">100% AI Production Cast:</h4>
                <div className="space-y-1.5">
                  {selectedSeries.aiCast.map((actor, idx) => (
                    <div key={idx} className="text-xs text-zinc-300 flex items-center gap-2">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      <span>{actor}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setIsEpisodeDrawerOpen(true)}
                className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <span>Browse All 100 Episodes</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === "catalog" && (
          <div className="w-full max-w-5xl py-6 space-y-6">
            <div>
              <h2 className="text-2xl font-black">All 100-Part AI Microdrama Series</h2>
              <p className="text-zinc-400 text-xs sm:text-sm">
                Binge-worthy 3-hour vertical dramas divided into 100 episodes. Watch first 5 free!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {sampleSeriesList.map((series) => (
                <div
                  key={series.id}
                  onClick={() => handleSelectSeries(series)}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-red-500/60 transition cursor-pointer group shadow-lg"
                >
                  <div className="aspect-[9/12] w-full relative overflow-hidden">
                    <img
                      src={series.coverImage}
                      alt={series.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className={`absolute top-3 left-3 ${series.isCompletelyFree ? "bg-emerald-600" : "bg-red-600"} text-white font-black text-[10px] uppercase px-2 py-0.5 rounded shadow`}>
                      {series.isCompletelyFree ? "⭐ 100% Free" : `${series.totalEpisodes} Episodes`}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                        {series.genre}
                      </div>
                      <h3 className="text-base font-black text-white">{series.title}</h3>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between text-xs text-zinc-400">
                    <span>{series.isCompletelyFree ? "All 20 Episodes Free" : "5 Episodes Free"}</span>
                    <span className="flex items-center gap-1 text-white font-bold group-hover:text-red-400 transition">
                      Watch <Play className="w-3.5 h-3.5 fill-current" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "aistudio" && <AIStudioStatus />}
      </main>

      {/* Episode Selection Drawer */}
      <EpisodeDrawer
        isOpen={isEpisodeDrawerOpen}
        onClose={() => setIsEpisodeDrawerOpen(false)}
        episodes={selectedSeries.episodes}
        currentEpisodeId={currentEpisode.id}
        onSelectEpisode={(ep) => setCurrentEpisode(ep)}
        isVip={isVip}
      />

      {/* Paywall Modal (₹79/month) */}
      <PaywallModal
        isOpen={isPaywallOpen}
        onClose={() => setIsPaywallOpen(false)}
        onSubscribe={() => setIsVip(true)}
        currentEpisodeNumber={currentEpisode.number}
        seriesTitle={selectedSeries.title}
      />

      {/* Footer with Legal Compliance Links */}
      <Footer />
    </div>
  );
}
