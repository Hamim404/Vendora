import { DELIVERY_FEES } from "./constants";

export function calculateOrderTotals({
  items = [],
  deliveryZone = "INSIDE_DHAKA",
  coupon = null,
  shippingConfig = DELIVERY_FEES,
}) {
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  let discount = 0;
  if (coupon && coupon.isActive && subtotal >= (coupon.minOrderAmount || 0)) {
    if (coupon.type === "percentage") {
      discount = Math.round((subtotal * coupon.value) / 100);
      if (coupon.maxDiscount) {
        discount = Math.min(discount, coupon.maxDiscount);
      }
    } else if (coupon.type === "fixed") {
      discount = Math.min(coupon.value, subtotal);
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);

  const qualifiesFreeDelivery =
    discountedSubtotal >= (shippingConfig.FREE_DELIVERY_THRESHOLD || 3000);

  const deliveryFee =
    items.length === 0 || qualifiesFreeDelivery
      ? 0
      : deliveryZone === "OUTSIDE_DHAKA"
      ? shippingConfig.OUTSIDE_DHAKA
      : shippingConfig.INSIDE_DHAKA;

  const total = discountedSubtotal + deliveryFee;

  return {
    subtotal,
    discount,
    deliveryFee,
    total,
    qualifiesFreeDelivery,
  };
}
