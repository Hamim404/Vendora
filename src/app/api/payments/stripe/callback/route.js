import { NextResponse } from "next/server";
import {
  confirmOnlinePaymentAction,
  failOnlinePaymentAction,
} from "@/actions/order.actions";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const orderId = String(formData.get("order_id") || "");
    const status = String(formData.get("status") || "").toUpperCase();

    if (!orderId) {
      return NextResponse.redirect(
        new URL("/checkout/fail?reason=missing_id", request.url),
        303
      );
    }

    if (status === "PAID" || status === "SUCCESS") {
      await confirmOnlinePaymentAction(orderId);
      return NextResponse.redirect(
        new URL(`/checkout/success?orderId=${encodeURIComponent(orderId)}`, request.url),
        303
      );
    }

    // Payment failed or cancelled -> restore reserved stock (FR-17)
    await failOnlinePaymentAction(orderId);
    return NextResponse.redirect(
      new URL(
        `/checkout/fail?orderId=${encodeURIComponent(orderId)}&reason=${encodeURIComponent(
          status || "FAILED"
        )}`,
        request.url
      ),
      303
    );
  } catch {
    return NextResponse.redirect(
      new URL("/checkout/fail?reason=server_error", request.url),
      303
    );
  }
}
