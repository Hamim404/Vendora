"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { ShoppingCart, Heart, Minus, Plus, Zap } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const emptySubscribe = () => () => {};

export function ProductPurchaseBox({ product }) {
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const router = useRouter();

  const outOfStock = product.stock <= 0;
  const wishlisted = mounted && isWishlisted(product.id);

  const handleBuyNow = () => {
    if (outOfStock) return;
    addItem(product, qty);
    router.push("/checkout");
  };

  return (
    <div className="space-y-4 pt-2">
      {/* Quantity Selector */}
      {!outOfStock && (
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">Quantity:</span>
          <div className="inline-flex items-center rounded-xl border border-divider bg-content1">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1}
              className="p-2.5 hover:bg-default-100 disabled:opacity-40 cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-10 text-center text-sm font-semibold">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
              disabled={qty >= product.stock}
              className="p-2.5 hover:bg-default-100 disabled:opacity-40 cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <span className="text-xs text-default-400">({product.stock} available)</span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="primary"
          size="lg"
          isDisabled={outOfStock}
          onPress={() => addItem(product, qty)}
          className="flex-1 min-w-[160px]"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>{outOfStock ? "Out of Stock" : "Add to Cart"}</span>
        </Button>

        {!outOfStock && (
          <Button
            variant="secondary"
            size="lg"
            onPress={handleBuyNow}
            className="flex-1 min-w-[140px]"
          >
            <Zap className="h-4 w-4" />
            <span>Buy Now</span>
          </Button>
        )}

        <Button
          isIconOnly
          variant="secondary"
          size="lg"
          aria-label="Toggle wishlist"
          onPress={() => toggleWishlist(product.id)}
        >
          <Heart
            className={`h-5 w-5 ${
              wishlisted ? "fill-danger text-danger" : "text-default-600"
            }`}
          />
        </Button>
      </div>
    </div>
  );
}
