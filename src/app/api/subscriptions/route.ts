import { NextResponse } from "next/server";
import { createRazorpaySubscription } from "@/lib/paymentService";

/**
 * API Route: /api/subscriptions
 * Initiates the ₹2 Trial + ₹79/mo UPI AutoPay Mandate
 */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const userId = body.userId || "guest_streamer";
    const userPhone = body.phone || "";

    const subscription = await createRazorpaySubscription(userId, userPhone);

    return NextResponse.json({
      success: true,
      subscription
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to initialize subscription" },
      { status: 500 }
    );
  }
}
