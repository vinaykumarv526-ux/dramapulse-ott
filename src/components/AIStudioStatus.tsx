"use client";

import React, { useState } from "react";
import { Sparkles, Video, Globe, Play, CheckCircle2, RefreshCw, Terminal, Layers } from "lucide-react";

export const AIStudioStatus: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "✅ Model initialized: Kling AI v1.5 + ElevenLabs Emotive Engine",
    "✅ Storyline complete: 100 Episodes generated with cliffhangers",
    "✅ Free hook rendered: Episode 1 to 5 assembled in 9:16 vertical 4K",
    "🚀 Social Auto-Publish: Episode 1 published to YouTube Shorts (yt_mock_1)",
    "🚀 Social Auto-Publish: Episode 1 published to Facebook Reels (fb_mock_1)",
    "💰 Paywall configured: Episode 6-100 locked behind ₹2 trial (7 days), then ₹79/month"
  ]);

  const handleSimulateGeneration = () => {
    setIsGenerating(true);
    setLogs((prev) => [...prev, "⏳ Launching AI Script Engine for New Microdrama Series..."]);

    setTimeout(() => {
      setLogs((prev) => [...prev, "🎬 AI Scriptwriter: Generated 100 dramatic cliffhanger episodes"]);
    }, 1000);

    setTimeout(() => {
      setLogs((prev) => [...prev, "🎨 Digital Actor Generation: Photorealistic cast synthesized (Kling v1.5)"]);
    }, 2000);

    setTimeout(() => {
      setLogs((prev) => [...prev, "🎙️ ElevenLabs: Dialogue voice synthesis & LipSync phoneme alignment"]);
    }, 3000);

    setTimeout(() => {
      setLogs((prev) => [
        ...prev,
        "📤 Auto-Publisher: Promoted Ep 1-5 to YouTube Shorts & Facebook Reels with ₹2 Trial CTA card!",
        "✨ Ready for viewers!"
      ]);
      setIsGenerating(false);
    }, 4000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 text-white space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-black border border-zinc-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-600/30 text-red-400 border border-red-500/40">
                Autonomous Studio Engine
              </span>
              <span className="text-zinc-500 text-xs">• Zero Human Staff</span>
            </div>
            <h2 className="text-2xl font-black tracking-tight text-white">
              AI Microdrama Production & Syndication
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1 max-w-xl">
              From scriptwriting to photorealistic AI human videos, voice cloning, automatic 9:16 FFmpeg assembly, and automated YouTube Shorts & Facebook Reels promotion.
            </p>
          </div>

          <button
            onClick={handleSimulateGeneration}
            disabled={isGenerating}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 font-extrabold text-sm shadow-xl shadow-red-600/20 transition disabled:opacity-50 shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`} />
            <span>{isGenerating ? "Synthesizing..." : "Trigger AI Production"}</span>
          </button>
        </div>
      </div>

      {/* 3 Core Engines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Production Pipeline */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-red-600/20 text-red-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-sm">1. AI Cast & Video</h4>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Generates realistic humans via Kling AI & MiniMax, coupled with ElevenLabs emotive speech and LipSync alignment.
          </p>
        </div>

        {/* 2. Format & Paywall */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-sm">2. 100 Episodes & Paywall</h4>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Episodes 1 to 5 are 100% free. Episodes 6 to 100 unlocked with a ₹2 7-day trial, then ₹79/month via Razorpay/Stripe.
          </p>
        </div>

        {/* 3. Social Marketing */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <Video className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-sm">3. YouTube & Facebook</h4>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Automatically publishes free episodes 1-5 to YouTube Shorts and Facebook Reels with pinned app links.
          </p>
        </div>
      </div>

      {/* Live Pipeline Terminal Output */}
      <div className="bg-black/90 border border-zinc-800 rounded-xl overflow-hidden shadow-xl">
        <div className="bg-zinc-900/80 px-4 py-2 border-b border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-red-500" />
            <span className="font-mono font-medium">pipeline/run_pipeline.py — Live Execution Log</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Active
          </span>
        </div>
        <div className="p-4 font-mono text-xs text-zinc-300 space-y-2 max-h-64 overflow-y-auto">
          {logs.map((log, index) => (
            <div key={index} className="flex items-start gap-2">
              <span className="text-zinc-600 select-none">&gt;</span>
              <span>{log}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
