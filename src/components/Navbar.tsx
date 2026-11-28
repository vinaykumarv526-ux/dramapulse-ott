"use client";

import React from "react";
import { Sparkles, Crown, Film, ShieldCheck, Share2 } from "lucide-react";

interface NavbarProps {
  isVip: boolean;
  onOpenPaywall: () => void;
  activeTab: "watch" | "catalog" | "aistudio";
  setActiveTab: (tab: "watch" | "catalog" | "aistudio") => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isVip, onOpenPaywall, activeTab, setActiveTab }) => {
  return (
    <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-zinc-800 px-4 py-3 flex items-center justify-between text-white">
      {/* Brand */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab("watch")}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 via-red-500 to-amber-500 flex items-center justify-center font-black shadow-lg shadow-red-500/20">
          <Film className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-zinc-200 to-red-400 bg-clip-text text-transparent">
            DRAMA<span className="text-red-500">PULSE</span>
          </span>
          <span className="block text-[10px] font-semibold text-zinc-400 uppercase tracking-widest">
            100% AI Microdramas
          </span>
        </div>
      </div>

      {/* Nav Tabs */}
      <nav className="hidden sm:flex items-center gap-1 bg-zinc-900/80 p-1 rounded-full border border-zinc-800">
        <button
          onClick={() => setActiveTab("watch")}
          className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
            activeTab === "watch" ? "bg-red-600 text-white shadow" : "text-zinc-400 hover:text-white"
          }`}
        >
          Watch Feed
        </button>
        <button
          onClick={() => setActiveTab("catalog")}
          className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
            activeTab === "catalog" ? "bg-red-600 text-white shadow" : "text-zinc-400 hover:text-white"
          }`}
        >
          All Series
        </button>
        <button
          onClick={() => setActiveTab("aistudio")}
          className={`px-3 py-1 text-xs font-medium rounded-full transition-all flex items-center gap-1 ${
            activeTab === "aistudio" ? "bg-red-600 text-white shadow" : "text-zinc-400 hover:text-white"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          AI Studio & Social
        </button>
      </nav>

      {/* VIP Status & Paywall Trigger */}
      <div className="flex items-center gap-2">
        {isVip ? (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold">
            <Crown className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>VIP Active</span>
          </div>
        ) : (
          <button
            onClick={onOpenPaywall}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white text-xs font-bold shadow-md shadow-red-600/30 transition-all transform hover:scale-105"
          >
            <Crown className="w-3.5 h-3.5" />
            <span>₹2 Trial (1 Wk)</span>
          </button>
        )}
      </div>
    </header>
  );
};
