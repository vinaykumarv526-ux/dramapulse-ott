import React from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, CheckCircle2, AlertTriangle } from "lucide-react";

export default function CancellationRefundPage() {
  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 max-w-4xl mx-auto">
      <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white text-xs mb-8 transition">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to DramaPulse App</span>
      </Link>

      <div className="space-y-8">
        <div>
          <div className="flex items-center gap-2 text-red-500 text-xs font-bold uppercase tracking-wider mb-2">
            <RefreshCw className="w-4 h-4" />
            <span>Fair Billing Policy</span>
          </div>
          <h1 className="text-3xl font-black">Cancellation & Refund Policy</h1>
          <p className="text-xs text-zinc-400 mt-1">Zero Hidden Traps • 100% Transparent e-Mandate Management</p>
        </div>

        <section className="space-y-3 text-sm text-zinc-300">
          <h2 className="text-lg font-bold text-white">1. How to Cancel Your Subscription (1-Click Options)</h2>
          <p>
            We believe in honest, frictionless customer experiences. You can cancel your subscription anytime before the next billing cycle through either of the following methods:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
              <h3 className="font-bold text-white text-xs mb-1">Option A: In-App 1-Click Cancel</h3>
              <p className="text-xs text-zinc-400">
                Go to <strong>Profile &gt; Manage Subscriptions</strong> and click <strong>Cancel Subscription</strong>. Your access will remain active until the end of the paid period.
              </p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
              <h3 className="font-bold text-white text-xs mb-1">Option B: In your UPI App (GPay / PhonePe / Paytm)</h3>
              <p className="text-xs text-zinc-400">
                Open your UPI App &gt; <strong>Autopay / Mandates</strong> &gt; Select <strong>DramaPulse</strong> &gt; Click <strong>Pause</strong> or <strong>Cancel Mandate</strong>.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3 text-sm text-zinc-300">
          <h2 className="text-lg font-bold text-white">2. Refund Guidelines</h2>
          <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-400">
            <li><strong>Trial Fee (₹2):</strong> The ₹2 trial fee is non-refundable as it grants immediate server provisioning and streaming access for 7 days.</li>
            <li><strong>Unintended Renewals:</strong> If you were charged ₹79 upon renewal and did not stream any locked content after the charge occurred, contact <span className="text-red-400">billing@dramapulse-ott.com</span> within 48 hours for a prompt refund.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
