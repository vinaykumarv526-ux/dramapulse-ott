import { NextResponse } from "next/server";
import crypto from "crypto";

/**
 * Webhook Route: /api/webhooks/razorpay
 * Listens for recurring debit events & subscription status from Razorpay with signature verification.
 */
export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    // Cryptographic signature check (when secret is configured)
    if (webhookSecret && signature) {
      const expectedSignature = crypto
        .createHmac("sha256", webhookSecret)
        .update(rawBody)
        .digest("hex");

      if (expectedSignature !== signature) {
        console.error("❌ Invalid Razorpay webhook signature");
        return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
      }
    }

    const body = JSON.parse(rawBody || "{}");
    const event = body.event;

    switch (event) {
      case "subscription.authenticated":
        // User paid ₹2 and approved the AutoPay mandate
        console.log("✅ AutoPay Mandate Approved! Subscription is active for 7 days.");
        break;

      case "subscription.charged":
        // Recurring charge executed (either ₹2 trial or subsequent ₹79 monthly debit)
        const amount = body.payload?.payment?.entity?.amount / 100;
        console.log(`💰 Successfully charged recurring payment: ₹${amount}`);
        break;

      case "subscription.cancelled":
        // User cancelled mandate via UPI app (PhonePe / GPay) or in-app
        console.log("⚠️ Subscription cancelled by user");
        break;

      default:
        console.log("Received webhook event:", event);
    }

    return NextResponse.json({ status: "ok" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
