export const ROLES = {
  CUSTOMER: "customer",
  VENDOR: "vendor",
  ADMIN: "admin",
};

export const ACCOUNT_STATUS = {
  ACTIVE: "active",
  BLOCKED: "blocked",
  SUSPENDED: "suspended",
};

export const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
  "Refund Requested",
  "Refunded",
];

export const DELIVERY_FEES = {
  INSIDE_DHAKA: 2,          // $2 Standard Metro Delivery
  OUTSIDE_DHAKA: 5,         // $5 Nationwide Delivery
  FREE_DELIVERY_THRESHOLD: 50, // Free delivery on orders $50+
};

export const LIMITS = {
  PRODUCTS_PER_PAGE: 12,
  MAX_IMAGE_SIZE_BYTES: 5 * 1024 * 1024,
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp"],
  REFUND_WINDOW_DAYS: 7,
};

