"use client";

import { useState } from "react";
import Image from "next/image";

export function ProductGallery({ images = [], name = "" }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const gallery =
    images.length > 0
      ? images
      : ["https://unsplash.com"];

  return (
    <div className="space-y-3">
      {/* Main Image */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-divider bg-default-100">
        <Image
          src={gallery[selectedIdx] || gallery[0]}
          alt={name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-all duration-300"
        />
      </div>

      {/* Thumbnails */}
      {gallery.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {gallery.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                selectedIdx === idx
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-divider opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`${name} thumbnail ${idx + 1}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
