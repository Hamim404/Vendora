"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button, Input } from "@heroui/react";
import {
  Trash2,
  Minus,
  Plus,
  Tag,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { calculateOrderTotals } from "@/lib/pricing";
import { formatCurrency } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { validateCouponAction } from "@/actions/order.actions";

const emptySubscribe = () => () => {};

export default function CartPage() {
  const { items, appliedCoupon, setAppliedCoupon, updateQuantity, removeItem } =
    useCart();
  const [couponInput, setCouponInput] = useState(appliedCoupon?.code || "");
  const [couponMsg, setCouponMsg] = useState(null);
  const [applying, setApplying] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="h-72 rounded-2xl bg-default-200 animate-pulse" />
      </div>
    );
  }

  const pricing = calculateOrderTotals({
    items,
    deliveryZone: "INSIDE_DHAKA",
    coupon: appliedCoupon,
  });

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setApplying(true);
    setCouponMsg(null);

    const res = await validateCouponAction(couponInput, pricing.subtotal);
    setApplying(false);

    if (!res.valid) {
      setAppliedCoupon(null);
      setCouponMsg({ type: "error", text: res.message });
      return;
    }

    setAppliedCoupon(res.coupon);
    setCouponMsg({
      type: "success",
      text: `Coupon "${res.coupon.code}" applied!`,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: "Shopping Cart" }]} />

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
        Shopping Cart
      </h1>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-divider bg-content1 p-12 text-center space-y-4">
          <ShoppingBag className="h-12 w-12 text-default-400 mx-auto" />
          <h2 className="text-lg font-bold">Your cart is empty</h2>
          <p className="text-sm text-default-500 max-w-md mx-auto">
            Looks like you haven’t added any items yet. Explore our verified
            sellers to find great deals.
          </p>
          <Link href="/shop">
            <Button variant="primary">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-divider bg-content1 p-4"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-divider bg-default-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <Link
                      href={`/product/${item.id}`}
                      className="font-semibold text-sm sm:text-base hover:text-primary transition-colors line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-default-500">
                      Seller: {item.vendorName}
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      {formatCurrency(item.price)}
                    </p>
                  </div>
                </div>

                {/* Quantity & Remove */}
                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="inline-flex items-center rounded-xl border border-divider bg-background">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="p-2 hover:bg-default-100 disabled:opacity-40 cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}
                      className="p-2 hover:bg-default-100 disabled:opacity-40 cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <span className="font-bold text-sm w-20 text-right">
                    {formatCurrency(item.price * item.quantity)}
                  </span>

                  <Button
                    isIconOnly
                    size="sm"
                    variant="ghost"
                    aria-label="Remove item"
                    onPress={() => removeItem(item.id)}
                    className="text-danger"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary & Coupon Box */}
          <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-5">
            <h2 className="font-bold text-lg">Order Summary</h2>

            {/* Coupon Form */}
            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-default-500">
                Promo Code
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1 flex items-center">
                  <Tag className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
                  <Input
                    placeholder="e.g. WELCOME10"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="pl-9 w-full uppercase"
                  />
                </div>
                <Button type="submit" variant="secondary" isDisabled={applying}>
                  Apply
                </Button>
              </div>
              {couponMsg && (
                <p
                  className={`text-xs font-medium ${
                    couponMsg.type === "error" ? "text-danger" : "text-success"
                  }`}
                >
                  {couponMsg.text}
                </p>
              )}
            </form>

            <div className="space-y-2.5 border-t border-divider pt-4 text-sm">
              <div className="flex justify-between text-default-500">
                <span>Subtotal</span>
                <span className="font-medium text-foreground">
                  {formatCurrency(pricing.subtotal)}
                </span>
              </div>

              {pricing.discount > 0 && (
                <div className="flex justify-between text-success">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span>-{formatCurrency(pricing.discount)}</span>
                </div>
              )}

              <div className="flex justify-between text-default-500">
                <span>Estimated Delivery</span>
                <span className="font-medium text-foreground">
                  {pricing.qualifiesFreeDelivery
                    ? "FREE ($50+)"
                    : `From ${formatCurrency(pricing.deliveryFee)}`}
                </span>
              </div>

              <div className="flex justify-between border-t border-divider pt-3 text-base font-bold">
                <span>Estimated Total</span>
                <span>{formatCurrency(pricing.total)}</span>
              </div>
            </div>

            <Link href="/checkout" className="block">
              <Button variant="primary" size="lg" className="w-full">
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
