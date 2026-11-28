"use client";

import React, { useState } from "react";
import { Crown, Check, ShieldCheck, Zap, X, Smartphone, RefreshCw } from "lucide-react";
import { openRazorpayAutoPayCheckout } from "@/lib/paymentService";

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubscribe: () => void;
  currentEpisodeNumber?: number;
  seriesTitle?: string;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({
  isOpen,
  onClose,
  onSubscribe,
  currentEpisodeNumber = 6,
  seriesTitle = "The Billionaire's Hidden Heiress"
}) => {
  const [processing, setProcessing] = useState(false);
  const [mandateStep, setMandateStep] = useState<"ready" | "authorizing" | "active">("ready");
  const [hasAgreed, setHasAgreed] = useState(true);

  if (!isOpen) return null;

  const handlePay = () => {
    setProcessing(true);
    setMandateStep("authorizing");

    openRazorpayAutoPayCheckout(
      "sub_trial_7d_2inr",
      (response) => {
        setProcessing(false);
        setMandateStep("active");
        onSubscribe();
        setTimeout(() => {
          onClose();
          setMandateStep("ready");
        }, 800);
      },
      (err) => {
        setProcessing(false);
        setMandateStep("ready");
        alert("AutoPay setup failed or cancelled. Please try again.");
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-gradient-to-b from-zinc-900 to-black border border-zinc-700/60 rounded-3xl p-6 text-white shadow-2xl shadow-red-600/20 overflow-hidden">
        {/* Glow accent */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-red-600/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-800/60 hover:bg-zinc-700 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center shadow-lg shadow-red-500/30 mb-4">
          <Crown className="w-8 h-8 text-white" />
        </div>

        {/* Title */}
        <div className="text-center mb-5">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-red-600/20 text-red-400 border border-red-500/30 mb-2">
            Episode {currentEpisodeNumber} Locked • First 5 Episodes Free
          </span>
          <h2 className="text-2xl font-black tracking-tight text-white">
            Unlock Full 100 Episodes
          </h2>
          <p className="text-zinc-400 text-xs mt-1">
            Continue watching <span className="text-zinc-200 font-medium">"{seriesTitle}"</span> without interruptions.
          </p>
        </div>

        {/* Pricing Card: ₹2 Trial for 1 Week, then ₹79/Month */}
        <div className="bg-zinc-800/60 border-2 border-red-500/70 rounded-2xl p-4 mb-5 relative">
          <div className="absolute -top-3 right-4 bg-gradient-to-r from-red-600 to-amber-500 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full shadow">
            Special 7-Day Trial
          </div>
          <div className="flex items-baseline justify-between mb-1">
            <div>
              <span className="text-sm font-bold text-zinc-200">1-Week VIP Access</span>
              <p className="text-[11px] text-zinc-400">Then ₹79/month • Cancel anytime</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-amber-400">₹2</span>
              <span className="text-zinc-400 text-xs font-semibold"> / 7 days</span>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-zinc-700/60 flex items-center justify-between text-[11px]">
            <span className="text-zinc-400">Recurring after 7 days:</span>
            <span className="text-white font-bold">₹79 / month</span>
          </div>
        </div>

        {/* Features List */}
        <div className="space-y-2.5 mb-6 text-xs text-zinc-300">
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
            <span>Instant unlock of all 100 episodes for just ₹2</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
            <span>7 full days of unlimited binge-watching</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
            <span>Renews at ₹79/mo • 1-click cancel before trial ends</span>
          </div>
        </div>

        {/* Mandatory Legal & AutoPay Consent Checkbox */}
        <div className="mb-4 bg-zinc-950/70 border border-zinc-800 p-2.5 rounded-xl">
          <label className="flex items-start gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hasAgreed}
              onChange={(e) => setHasAgreed(e.target.checked)}
              className="mt-0.5 rounded border-zinc-700 text-red-600 focus:ring-red-500 bg-zinc-900"
            />
            <span className="text-[10px] text-zinc-400 leading-tight">
              I authorize an immediate <strong>₹2 trial for 7 days</strong>, followed by automatic renewal at <strong>₹79/month</strong>. I can cancel anytime with 1-click in my profile or UPI app. I agree to the{" "}
              <a href="/terms" target="_blank" className="text-red-400 underline">Terms</a> &{" "}
              <a href="/cancellation-refunds" target="_blank" className="text-red-400 underline">Cancellation Policy</a>.
            </span>
          </label>
        </div>

        {/* CTA Button */}
        <button
          onClick={handlePay}
          disabled={processing || !hasAgreed}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-extrabold text-sm tracking-wide shadow-xl shadow-red-600/30 transition transform active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {processing ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Setting up UPI AutoPay...</span>
            </div>
          ) : (
            <>
              <Zap className="w-4 h-4 fill-white" />
              <span>Authorize ₹2 Mandate & Watch Now</span>
            </>
          )}
        </button>

        {/* AutoPay Provider Badges & Compliance note */}
        <div className="mt-4 pt-3 border-t border-zinc-800/80 text-center space-y-1.5">
          <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-400 font-medium">
            <span>Supported via:</span>
            <span className="text-zinc-200 font-bold bg-zinc-800 px-1.5 py-0.5 rounded">GPay</span>
            <span className="text-zinc-200 font-bold bg-zinc-800 px-1.5 py-0.5 rounded">PhonePe</span>
            <span className="text-zinc-200 font-bold bg-zinc-800 px-1.5 py-0.5 rounded">Paytm</span>
            <span className="text-zinc-200 font-bold bg-zinc-800 px-1.5 py-0.5 rounded">Cards</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-500">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Pre-debit SMS sent 24-48 hrs before recurring ₹79 charge</span>
          </div>
          <div className="text-[9px] text-zinc-600">
            🤖 Synthetic Media: Characters and scenes are generated with Artificial Intelligence.
          </div>
        </div>
      </div>
    </div>
  );
};
