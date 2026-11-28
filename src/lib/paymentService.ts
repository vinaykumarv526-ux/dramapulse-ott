/**
 * UPI AutoPay & Recurring Subscription Service
 * Integrates with Razorpay Subscriptions / Stripe Billing for ₹2 trial -> ₹79/mo recurring mandate.
 */

export interface SubscriptionPlan {
  planId: string;
  name: string;
  trialAmount: number; // ₹2 in paise = 200
  trialPeriodDays: number; // 7 days
  recurringAmount: number; // ₹79 in paise = 7900
  interval: "monthly";
}

export const DRAMAPULSE_PLAN: SubscriptionPlan = {
  planId: "plan_drama_trial_79",
  name: "DramaPulse VIP 7-Day Trial",
  trialAmount: 200, // ₹2
  trialPeriodDays: 7,
  recurringAmount: 7900, // ₹79
  interval: "monthly"
};

/**
 * Creates an e-Mandate / UPI AutoPay subscription via Razorpay
 * Backend API handler logic
 */
export async function createRazorpaySubscription(userId: string, userPhone: string) {
  /*
  In production, this calls Razorpay Subscriptions API:
  POST https://api.razorpay.com/v1/subscriptions
  {
    "plan_id": DRAMAPULSE_PLAN.planId,
    "total_count": 12, // 12 months or ongoing
    "quantity": 1,
    "customer_notify": 1,
    "start_at": Math.floor(Date.now() / 1000) + (7 * 86400), // First ₹79 charge after 7 days
    "addons": [
      {
        "item": {
          "name": "7-Day VIP Trial Access Fee",
          "amount": 200, // Immediate ₹2 charge
          "currency": "INR"
        }
      }
    ],
    "notes": {
      "user_id": userId
    }
  }
  */

  return {
    subscriptionId: `sub_mock_${Date.now()}`,
    trialAmount: 2,
    recurringAmount: 79,
    trialDays: 7,
    status: "created"
  };
}

/**
 * Client-side Razorpay UPI AutoPay checkout initiator
 */
export function openRazorpayAutoPayCheckout(
  subscriptionId: string,
  onSuccess: (response: any) => void,
  onFailure: (err: any) => void
) {
  const options = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_placeholder",
    subscription_id: subscriptionId,
    name: "DramaPulse OTT",
    description: "7-Day Trial for ₹2, auto-renews at ₹79/mo",
    image: "/favicon.ico",
    recurring: true, // Enables UPI AutoPay (GPay, PhonePe, Paytm) & Card e-mandate
    handler: function (response: any) {
      // response.razorpay_payment_id
      // response.razorpay_subscription_id
      // response.razorpay_signature
      console.log("AutoPay Mandate Successfully Authorized:", response);
      onSuccess(response);
    },
    prefill: {
      name: "Streamer",
      contact: "9999999999"
    },
    theme: {
      color: "#e11d48"
    }
  };

  // If Razorpay SDK is loaded on window:
  if (typeof window !== "undefined" && (window as any).Razorpay) {
    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  } else {
    console.log("Mocking AutoPay Mandate Authorization...");
    setTimeout(() => {
      onSuccess({
        razorpay_payment_id: "pay_mock_mandate_001",
        razorpay_subscription_id: subscriptionId,
        status: "active"
      });
    }, 1500);
  }
}
