import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

const API_URL = process.env.API_URL || "http://localhost:5000/api";
const INTERNAL_API_SECRET = process.env.INTERNAL_API_SECRET || "";

export async function POST(request) {
  const rawBody = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: "Missing Stripe signature or secret" },
      { status: 400 },
    );
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    return NextResponse.json(
      { error: `Webhook Error: ${err.message}` },
      { status: 400 },
    );
  }

  const session = event.data?.object;
  const orderId = session?.metadata?.orderId;

  if (orderId) {
    let targetStatus = null;
    if (event.type === "checkout.session.completed") {
      targetStatus = "PAID";
    } else if (
      event.type === "checkout.session.expired" ||
      event.type === "payment_intent.payment_failed"
    ) {
      targetStatus = "FAILED";
    }

    if (targetStatus) {
      const expressRes = await fetch(
        `${API_URL}/orders/${encodeURIComponent(orderId)}/payment-status`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-internal-secret": INTERNAL_API_SECRET,
          },
          body: JSON.stringify({ status: targetStatus }),
        },
      );

      // Return 500 if Express failed so Stripe retries delivery automatically
      if (!expressRes.ok) {
        return NextResponse.json(
          { error: "Failed to sync payment status with Express server" },
          { status: 500 },
        );
      }
    }
  }

  return NextResponse.json({ received: true });
}
