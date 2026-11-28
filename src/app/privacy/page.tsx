import React from "react";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 max-w-4xl mx-auto">
      <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white text-xs mb-8 transition">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to DramaPulse App</span>
      </Link>

      <div className="space-y-8">
        <div>
          <div className="flex items-center gap-2 text-red-500 text-xs font-bold uppercase tracking-wider mb-2">
            <Lock className="w-4 h-4" />
            <span>Data Privacy</span>
          </div>
          <h1 className="text-3xl font-black">Privacy Policy</h1>
          <p className="text-xs text-zinc-400 mt-1">Compliant with the Digital Personal Data Protection (DPDP) Act, 2023</p>
        </div>

        <section className="space-y-3 text-sm text-zinc-300">
          <h2 className="text-lg font-bold text-white">1. Information We Collect</h2>
          <p>
            We collect minimal information necessary to deliver video streaming and manage your subscription:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-400">
            <li>Account details (phone number, email address, device identifier).</li>
            <li>Transaction identifiers and subscription mandate status (processed via RBI-licensed payment gateways). We do not store raw UPI PINs or complete card numbers.</li>
            <li>Viewing progress, episode watch history, and user preferences.</li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-zinc-300">
          <h2 className="text-lg font-bold text-white">2. How We Use Your Data</h2>
          <p>
            Data is strictly used to authenticate your session, maintain video progress across devices, send mandatory pre-debit notices, and personalize drama recommendations. We never sell your personal data to third-party data brokers.
          </p>
        </section>

        <section className="space-y-3 text-sm text-zinc-300">
          <h2 className="text-lg font-bold text-white">3. Data Deletion Rights</h2>
          <p>
            You have the right to request deletion of your account and associated watch history by contacting us at{" "}
            <span className="text-red-400">privacy@dramapulse-ott.com</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
