"use client";

import { useState } from "react";
import Image from "next/image";
import { Input } from "@heroui/react";
import { Upload, AlertCircle, Link2 } from "lucide-react";
import { validateImageFile } from "@/lib/validators";

export function ImageUploader({ value = "", onChange }) {
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState(value);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const check = validateImageFile(file);
    if (!check.valid) {
      setError(check.error);
      return;
    }

    setError("");
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      setPreviewUrl(dataUrl);
      onChange(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleUrlChange = (url) => {
    setError("");
    setPreviewUrl(url);
    onChange(url);
  };

  return (
    <div className="space-y-3">
      <label className="text-xs font-medium text-default-600 block">
        Product Image (JPG, PNG, or WebP • Max 5 MB)
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        {/* File Dropzone */}
        <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-divider bg-background p-5 text-center cursor-pointer hover:border-primary transition-colors">
          <Upload className="h-6 w-6 text-primary mb-1.5" />
          <span className="text-xs font-semibold">Click to upload image</span>
          <span className="text-[11px] text-default-400 mt-0.5">
            JPG, PNG, WebP up to 5 MB
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {/* Live Preview */}
        <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-divider bg-default-100 flex items-center justify-center">
          {previewUrl ? (
            <Image
              src={previewUrl}
              alt="Product preview"
              fill
              unoptimized
              sizes="240px"
              className="object-cover"
            />
          ) : (
            <span className="text-xs text-default-400">No image selected</span>
          )}
        </div>
      </div>

      {/* Direct URL Alternative */}
      <div className="relative flex items-center">
        <Link2 className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
        <Input
          placeholder="Or paste an image URL (https://unsplash.com...)"
          value={value}
          onChange={(e) => handleUrlChange(e.target.value)}
          className="pl-9 w-full text-xs"
        />
      </div>

      {error && (
        <p className="flex items-center gap-1.5 text-xs text-danger font-medium">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
