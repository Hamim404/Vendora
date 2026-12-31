"use client";

import { useState } from "react";

export function VendorAvatar({ name = "V", logo = "", size = "md" }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initial = (name || "V").trim().charAt(0).toUpperCase();

  const sizeClass =
    size === "lg"
      ? "h-16 w-16 sm:h-20 sm:w-20 text-2xl rounded-2xl"
      : "h-12 w-12 text-lg rounded-xl";

  if (logo && !imgFailed) {
    return (
      <img
        src={logo}
        alt={name}
        onError={() => setImgFailed(true)}
        className={`${sizeClass} object-cover border border-divider shrink-0`}
      />
    );
  }

  return (
    <div
      aria-label={name}
      className={`${sizeClass} flex items-center justify-center bg-primary/15 text-primary font-bold border border-primary/25 shrink-0 select-none`}
    >
      {initial}
    </div>
  );
}

export function VendorBanner({
  name = "Vendor",
  banner = "",
  heightClass = "h-32",
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (banner && !imgFailed) {
    return (
      <img
        src={banner}
        alt={name}
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div
      className={`h-full w-full ${heightClass} bg-gradient-to-r from-primary/15 via-primary/5 to-secondary/15 flex items-center justify-center`}
    >
      <span className="text-xs font-semibold uppercase tracking-widest text-primary/60">
        {name}
      </span>
    </div>
  );
}
