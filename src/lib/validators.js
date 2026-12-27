export function validateImageFile(file) {
  if (!file) return { valid: false, error: "No file selected." };
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: "Only JPG, PNG, and WebP images are allowed." };
  }
  const maxBytes = 5 * 1024 * 1024; // 5 MB (FR-32)
  if (file.size > maxBytes) {
    return { valid: false, error: "Image must be 5 MB or smaller." };
  }
  return { valid: true };
}

export function validateShippingAddress(addr) {
  const errors = {};
  if (!addr?.fullName?.trim() || addr.fullName.trim().length < 2) {
    errors.fullName = "Recipient full name is required.";
  }
  if (!addr?.phone?.trim() || addr.phone.trim().length < 7) {
    errors.phone = "Valid phone number is required.";
  }
  if (!addr?.street?.trim() || addr.street.trim().length < 5) {
    errors.street = "Complete street/house address is required.";
  }
  if (!addr?.city?.trim()) {
    errors.city = "City / District is required.";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateProductInput(data) {
  const errors = {};
  if (!data?.name?.trim() || data.name.trim().length < 3) {
    errors.name = "Product title must be at least 3 characters.";
  }
  const price = Number(data?.price);
  if (!price || price <= 0) {
    errors.price = "Price must be greater than $0.";
  }
  if (data?.oldPrice && Number(data.oldPrice) <= price) {
    errors.oldPrice = "Regular price must be higher than sale price.";
  }
  if (Number(data?.stock) < 0 || Number.isNaN(Number(data?.stock))) {
    errors.stock = "Stock cannot be negative.";
  }
  if (!data?.description?.trim() || data.description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters.";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
