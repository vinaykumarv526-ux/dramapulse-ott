import React from "react";
import Link from "next/link";
import { ShieldCheck, Film } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-zinc-950 border-t border-zinc-800 text-zinc-400 text-xs py-8 px-4 sm:px-8 mt-12">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-red-600 flex items-center justify-center font-black text-white">
              <Film className="w-3.5 h-3.5" />
            </div>
            <span className="font-extrabold text-sm text-white tracking-tight">
              DRAMA<span className="text-red-500">PULSE</span>
            </span>
          </div>
          <p className="text-[11px] text-zinc-500">
            100% Autonomous AI Microdramas • Zero Human Staff
          </p>
        </div>

        {/* Legal Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-zinc-400 text-xs">
          <Link href="/terms" className="hover:text-white transition">
            Terms of Service
          </Link>
          <span className="text-zinc-700">•</span>
          <Link href="/privacy" className="hover:text-white transition">
            Privacy Policy
          </Link>
          <span className="text-zinc-700">•</span>
          <Link href="/cancellation-refunds" className="hover:text-white transition">
            Cancellation & Refunds
          </Link>
        </div>

        {/* Compliance Badge */}
        <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>RBI e-Mandate & IT Rules 2021 Compliant</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto text-center mt-6 pt-4 border-t border-zinc-900 text-[10px] text-zinc-600">
        © 2026 DramaPulse Digital Media. Synthetic Media Disclosure: All characters and scenarios are AI-generated.
      </div>
    </footer>
  );
};
