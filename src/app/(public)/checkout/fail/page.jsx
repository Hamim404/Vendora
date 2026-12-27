import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { XCircle, RotateCcw, ShoppingBag } from "lucide-react";

export const metadata = { title: "Payment Failed" };

async function FailContent({ searchParams }) {
  const { orderId, reason } = await searchParams;

  return (
    <div className="rounded-2xl border border-danger/30 bg-content1 p-8 text-center space-y-6">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-danger/15 text-danger">
        <XCircle className="h-9 w-9" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">
          Payment Was Not Completed
        </h1>
        <p className="text-sm text-default-500">
          {orderId
            ? `Payment for order ${orderId} failed or was cancelled (${reason || "Cancelled"}). Reserved stock has been restored.`
            : "Your online payment could not be verified. No charges were finalized."}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
        <Link href="/cart">
          <Button variant="primary">
            <RotateCcw className="h-4 w-4" />
            <span>Return to Cart & Retry</span>
          </Button>
        </Link>
        <Link href="/shop">
          <Button variant="secondary">
            <ShoppingBag className="h-4 w-4" />
            <span>Back to Shop</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutFailPage({ searchParams }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <Suspense
        fallback={
          <div className="h-72 rounded-2xl bg-default-200 animate-pulse" />
        }
      >
        <FailContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
