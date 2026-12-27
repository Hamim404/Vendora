"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import {
  MapPin,
  CreditCard,
  Truck,
  ShieldCheck,
  Tag,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { calculateOrderTotals } from "@/lib/pricing";
import { formatCurrency } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  placeOrderAction,
  validateCouponAction,
} from "@/actions/order.actions";

const emptySubscribe = () => () => {};

export default function CheckoutPage() {
  const { user, isLoggedIn } = useAuth();
  const { items, appliedCoupon, setAppliedCoupon, clearCart } = useCart();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: "Sadia Afrin",
    phone: "01614000004",
    street: "House 14, Road 7, Dhanmondi",
    city: "Dhaka",
    deliveryZone: "INSIDE_DHAKA",
    paymentMethod: "COD",
  });

  const [couponCode, setCouponCode] = useState(appliedCoupon?.code || "");
  const [couponFeedback, setCouponFeedback] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [stripeSessionOrder, setStripeSessionOrder] = useState(null);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="h-96 rounded-2xl bg-default-200 animate-pulse" />
      </div>
    );
  }

  const pricing = calculateOrderTotals({
    items,
    deliveryZone: form.deliveryZone,
    coupon: appliedCoupon,
  });

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponFeedback(null);
    const res = await validateCouponAction(couponCode, pricing.subtotal);
    if (!res.valid) {
      setAppliedCoupon(null);
      setCouponFeedback({ type: "error", text: res.message });
      return;
    }
    setAppliedCoupon(res.coupon);
    setCouponFeedback({
      type: "success",
      text: `Applied "${res.coupon.code}"`,
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    setServerError("");

    if (!isLoggedIn) {
      router.push("/auth/login?next=/checkout");
      return;
    }

    setSubmitting(true);
    const res = await placeOrderAction({
      cartItems: items,
      shippingAddress: {
        fullName: form.fullName,
        phone: form.phone,
        street: form.street,
        city: form.city,
        deliveryZone: form.deliveryZone,
      },
      couponCode: appliedCoupon?.code || "",
      paymentMethod: form.paymentMethod,
    });
    setSubmitting(false);

    if (!res.success) {
      if (res.errors) setFieldErrors(res.errors);
      if (res.message) setServerError(res.message);
      return;
    }

    clearCart();

    if (form.paymentMethod === "STRIPE" && res.checkoutUrl) {
      window.location.href = res.checkoutUrl;
    } else {
      router.push(`/checkout/success?orderId=${res.order.id}`);
    }
  };

  if (stripeSessionOrder) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-2xl border border-divider bg-content1 p-8 space-y-6 text-center shadow-lg">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CreditCard className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <span className="badge badge-primary badge-sm">
              Stripe Checkout (USD Sandbox)
            </span>
            <h1 className="text-xl font-bold pt-1">Complete Card Payment</h1>
            <p className="text-xs text-default-500">
              Order ID:{" "}
              <span className="font-mono font-semibold">
                {stripeSessionOrder.id}
              </span>
            </p>
          </div>

          <div className="rounded-xl bg-background p-4 border border-divider">
            <p className="text-xs text-default-500">Total Amount (USD)</p>
            <p className="text-3xl font-bold text-primary mt-1">
              {formatCurrency(stripeSessionOrder.total)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <form action="/api/payments/stripe/callback" method="POST">
              <input
                type="hidden"
                name="order_id"
                value={stripeSessionOrder.id}
              />
              <input type="hidden" name="status" value="PAID" />
              <Button type="submit" variant="primary" className="w-full">
                Simulate Stripe Paid
              </Button>
            </form>

            <form action="/api/payments/stripe/callback" method="POST">
              <input
                type="hidden"
                name="order_id"
                value={stripeSessionOrder.id}
              />
              <input type="hidden" name="status" value="FAILED" />
              <Button
                type="submit"
                variant="secondary"
                className="w-full text-danger"
              >
                Simulate Stripe Fail
              </Button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold">No items in checkout</h1>
        <p className="text-sm text-default-500">
          Add products to your cart before checking out.
        </p>
        <Link href="/shop">
          <Button variant="primary">Browse Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs
        items={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]}
      />

      <div className="flex justify-center">
        <ul className="steps steps-horizontal w-full max-w-lg text-xs">
          <li className="step step-primary">Cart</li>
          <li className="step step-primary">Shipping & Payment</li>
          <li className="step">Confirmation</li>
        </ul>
      </div>

      {!isLoggedIn && (
        <div className="rounded-xl border border-warning/40 bg-warning/10 p-4 flex items-center justify-between gap-4">
          <p className="text-sm font-medium">
            Please log in to complete your order and track delivery.
          </p>
          <Link href="/auth/login?next=/checkout">
            <Button size="sm" variant="primary">
              Login Now
            </Button>
          </Link>
        </div>
      )}

      {serverError && (
        <div className="rounded-xl border border-danger/40 bg-danger/10 p-4 flex items-center gap-2.5 text-sm text-danger">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
      >
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-4">
            <div className="flex items-center gap-2 font-bold text-lg">
              <MapPin className="h-5 w-5 text-primary" />
              <span>Shipping Address</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-default-600">
                  Recipient Name
                </label>
                <Input
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                  placeholder="Full name"
                  className="w-full"
                />
                {fieldErrors.fullName && (
                  <p className="text-xs text-danger">{fieldErrors.fullName}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-default-600">
                  Mobile Number
                </label>
                <Input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="017XXXXXXXX"
                  className="w-full"
                />
                {fieldErrors.phone && (
                  <p className="text-xs text-danger">{fieldErrors.phone}</p>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-default-600">
                Street / House Address
              </label>
              <Input
                value={form.street}
                onChange={(e) => setForm({ ...form, street: e.target.value })}
                placeholder="House, Road, Area"
                className="w-full"
              />
              {fieldErrors.street && (
                <p className="text-xs text-danger">{fieldErrors.street}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-default-600">
                  City / District
                </label>
                <Input
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="e.g. Dhaka, New York"
                  className="w-full"
                />
                {fieldErrors.city && (
                  <p className="text-xs text-danger">{fieldErrors.city}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-default-600">
                  Delivery Zone
                </label>
                <select
                  value={form.deliveryZone}
                  onChange={(e) =>
                    setForm({ ...form, deliveryZone: e.target.value })
                  }
                  className="w-full rounded-xl border border-divider bg-background px-3 py-2 text-sm outline-none focus:border-primary"
                >
                  <option value="INSIDE_DHAKA">
                    Standard Metro Delivery ($2)
                  </option>
                  <option value="OUTSIDE_DHAKA">
                    Nationwide / International ($5)
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-4">
            <div className="flex items-center gap-2 font-bold text-lg">
              <CreditCard className="h-5 w-5 text-primary" />
              <span>Payment Method</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
                  form.paymentMethod === "COD"
                    ? "border-primary bg-primary/5"
                    : "border-divider hover:border-default-400"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={form.paymentMethod === "COD"}
                  onChange={() => setForm({ ...form, paymentMethod: "COD" })}
                  className="mt-1 accent-primary"
                />
                <div>
                  <p className="font-semibold text-sm">
                    Cash on Delivery (COD)
                  </p>
                  <p className="text-xs text-default-500 mt-0.5">
                    Pay in cash when your parcel arrives at your doorstep.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
                  form.paymentMethod === "STRIPE"
                    ? "border-primary bg-primary/5"
                    : "border-divider hover:border-default-400"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={form.paymentMethod === "STRIPE"}
                  onChange={() => setForm({ ...form, paymentMethod: "STRIPE" })}
                  className="mt-1 accent-primary"
                />
                <div>
                  <p className="font-semibold text-sm">
                    Card / International (Stripe)
                  </p>
                  <p className="text-xs text-default-500 mt-0.5">
                    Pay securely in USD via Visa, Mastercard, or Apple Pay.
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-5">
          <h2 className="font-bold text-lg">
            Order Review ({items.length} items)
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-divider">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div className="truncate">
                    <p className="font-medium truncate">{item.name}</p>
                    <p className="text-xs text-default-400">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-semibold shrink-0">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Promo Code */}
          <div className="border-t border-divider pt-4 space-y-2">
            <div className="flex gap-2">
              <div className="relative flex-1 flex items-center">
                <Tag className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
                <Input
                  placeholder="Coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="pl-9 w-full uppercase text-xs"
                />
              </div>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onPress={handleApplyCoupon}
              >
                Apply
              </Button>
            </div>
            {couponFeedback && (
              <p
                className={`text-xs ${
                  couponFeedback.type === "error"
                    ? "text-danger"
                    : "text-success"
                }`}
              >
                {couponFeedback.text}
              </p>
            )}
          </div>

          {/* Totals */}
          <div className="space-y-2 border-t border-divider pt-4 text-sm">
            <div className="flex justify-between text-default-500">
              <span>Subtotal</span>
              <span className="font-medium text-foreground">
                {formatCurrency(pricing.subtotal)}
              </span>
            </div>

            {pricing.discount > 0 && (
              <div className="flex justify-between text-success">
                <span>Promo Discount</span>
                <span>-{formatCurrency(pricing.discount)}</span>
              </div>
            )}

            <div className="flex justify-between text-default-500">
              <span className="flex items-center gap-1">
                <Truck className="h-3.5 w-3.5" /> Delivery Fee
              </span>
              <span className="font-medium text-foreground">
                {pricing.deliveryFee === 0
                  ? "FREE"
                  : formatCurrency(pricing.deliveryFee)}
              </span>
            </div>

            <div className="flex justify-between border-t border-divider pt-3 text-base font-bold">
              <span>Total Payable</span>
              <span className="text-primary">
                {formatCurrency(pricing.total)}
              </span>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            isDisabled={submitting}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{submitting ? "Placing Order..." : "Confirm Order"}</span>
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-default-400">
            <ShieldCheck className="h-3.5 w-3.5 text-success" />
            <span>Server-verified USD pricing & 7-day buyer protection</span>
          </p>
        </div>
      </form>
    </div>
  );
}
