import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield, AlertCircle } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 max-w-4xl mx-auto">
      <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white text-xs mb-8 transition">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to DramaPulse App</span>
      </Link>

      <div className="space-y-8">
        <div>
          <div className="flex items-center gap-2 text-red-500 text-xs font-bold uppercase tracking-wider mb-2">
            <Shield className="w-4 h-4" />
            <span>Legal Documentation</span>
          </div>
          <h1 className="text-3xl font-black">Terms of Service & Subscription Agreement</h1>
          <p className="text-xs text-zinc-400 mt-1">Last Updated: November 2026</p>
        </div>

        <section className="space-y-3 text-sm text-zinc-300">
          <h2 className="text-lg font-bold text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using DramaPulse (the "Platform", "we", "us"), you agree to be bound by these Terms of Service. If you do not agree, do not use the Platform.
          </p>
        </section>

        <section className="space-y-3 text-sm text-zinc-300">
          <h2 className="text-lg font-bold text-white">2. Subscription, Trial & Auto-Renewal Terms</h2>
          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2 text-xs">
            <p className="font-semibold text-white">Trial Offer Mechanics:</p>
            <ul className="list-disc pl-5 space-y-1 text-zinc-400">
              <li><strong>Free Episodes:</strong> Episodes 1 to 5 of our microdramas are available free of charge without requiring payment details.</li>
              <li><strong>7-Day VIP Trial:</strong> Access to Episode 6 through 100 requires authorization of a 7-day trial fee of <strong>₹2 (inclusive of taxes)</strong>.</li>
              <li><strong>Recurring Billing:</strong> Upon expiration of the 7-day trial period, your subscription will automatically renew at <strong>₹79 per month</strong> until cancelled by you.</li>
              <li><strong>Pre-Debit Notifications:</strong> In compliance with Reserve Bank of India (RBI) e-mandate circulars, an automated SMS/email notification will be dispatched 24 to 48 hours prior to each recurring charge.</li>
            </ul>
          </div>
        </section>

        <section className="space-y-3 text-sm text-zinc-300">
          <h2 className="text-lg font-bold text-white">3. Cancellation & Refunds</h2>
          <p>
            You may cancel your subscription at any time. Cancellation takes effect at the end of your current billing period. Detailed cancellation instructions are provided in our{" "}
            <Link href="/cancellation-refunds" className="text-red-400 underline">
              Cancellation & Refund Policy
            </Link>.
          </p>
        </section>

        <section className="space-y-3 text-sm text-zinc-300">
          <h2 className="text-lg font-bold text-white">4. Synthetic Media & AI Content Disclosure</h2>
          <p>
            All characters, voices, and scenes on DramaPulse are generated using artificial intelligence, synthetic media, and digital actor technologies. All characters depicted are fictional. Any resemblance to real persons, living or dead, is purely coincidental.
          </p>
        </section>

        <section className="space-y-3 text-sm text-zinc-300">
          <h2 className="text-lg font-bold text-white">5. Statutory Grievance Redressal Officer (IT Rules, 2021)</h2>
          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-xs space-y-1">
            <p className="font-semibold text-white">Grievance Officer:</p>
            <p className="text-zinc-400">Name: Mr. R. Sharma</p>
            <p className="text-zinc-400">Designation: Compliance & Grievance Officer, DramaPulse Digital Media</p>
            <p className="text-zinc-400">Email: grievance@dramapulse-ott.com</p>
            <p className="text-zinc-400">Response Timeline: Acknowledgement within 24 hours; resolution within 15 days.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
