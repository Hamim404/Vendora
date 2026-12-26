import { LIMITS } from "./constants";

export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: "Please select an image file." };
  }
  if (!LIMITS.ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: "Only JPG, PNG, and WebP images are allowed.",
    };
  }
  if (file.size > LIMITS.MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      error: "Image size must not exceed 5 MB.",
    };
  }
  return { valid: true, error: null };
}

export function validateProductInput(data) {
  const errors = {};

  if (!data.name || data.name.trim().length < 3) {
    errors.name = "Product title must be at least 3 characters.";
  }
  if (!data.categorySlug) {
    errors.categorySlug = "Please select a category.";
  }
  const price = Number(data.price);
  if (!price || price <= 0) {
    errors.price = "Price must be greater than $0.";
  }
  if (data.oldPrice && Number(data.oldPrice) <= price) {
    errors.oldPrice = "Regular price must be higher than the sale price.";
  }
  const stock = Number(data.stock);
  if (Number.isNaN(stock) || stock < 0) {
    errors.stock = "Stock cannot be negative.";
  }
  if (!data.description || data.description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCheckoutInput(data) {
  const errors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = "Recipient name is required.";
  }
  if (!data.phone || !/^01[3-9]\d{8}$/.test(data.phone.trim())) {
    errors.phone = "Enter a valid 11-digit mobile number (e.g., 017XXXXXXXX).";
  }
  if (!data.street || data.street.trim().length < 5) {
    errors.street = "Please provide a complete street/house address.";
  }
  if (!data.city || data.city.trim().length < 2) {
    errors.city = "City / District is required.";
  }
  if (!["INSIDE_DHAKA", "OUTSIDE_DHAKA"].includes(data.deliveryZone)) {
    errors.deliveryZone = "Select a valid delivery zone.";
  }
  if (!["COD", "SSLCOMMERZ"].includes(data.paymentMethod)) {
    errors.paymentMethod = "Select a payment method.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

