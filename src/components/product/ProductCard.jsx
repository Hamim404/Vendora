"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Card, Button } from "@heroui/react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatCurrency } from "@/lib/format";

const emptySubscribe = () => () => {};

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const outOfStock = product.stock <= 0;
  const wishlisted = mounted && isWishlisted(product.id);

  const discountPercent = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="h-full"
    >
      <Card className="h-full overflow-hidden border border-divider/60">
        {/* Image & Badges */}
        <div className="relative aspect-square w-full overflow-hidden bg-default-100">
          <Link href={`/product/${product.id}`} className="block relative h-full w-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className={`object-cover transition-transform duration-300 hover:scale-105 ${
                outOfStock ? "opacity-55 grayscale" : ""
              }`}
            />
          </Link>

          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {outOfStock ? (
              <span className="badge badge-error badge-sm font-medium text-white">
                Out of Stock
              </span>
            ) : (
              discountPercent > 0 && (
                <span className="badge badge-primary badge-sm font-medium">
                  -{discountPercent}%
                </span>
              )
            )}
          </div>

          <Button
            isIconOnly
            size="sm"
            variant="secondary"
            aria-label="Toggle wishlist"
            onPress={() => toggleWishlist(product.id)}
            className="absolute top-2.5 right-2.5 z-10 rounded-full bg-background/80 backdrop-blur-sm"
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                wishlisted ? "fill-danger text-danger" : "text-default-600"
              }`}
            />
          </Button>
        </div>

        {/* Product Info */}
        <Card.Content className="p-3.5 flex flex-col justify-between gap-2">
          <div>
            <Link
              href={`/vendors/${product.vendorId}`}
              className="text-xs text-default-400 hover:text-primary transition-colors"
            >
              {product.vendor.name}
            </Link>
            <Link href={`/product/${product.id}`}>
              <h3 className="font-semibold text-sm line-clamp-2 mt-0.5 hover:text-primary transition-colors">
                {product.name}
              </h3>
            </Link>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-1 text-xs text-default-500">
              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
              <span className="font-medium text-foreground">{product.rating}</span>
              <span>({product.reviewsCount})</span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold text-foreground">
                {formatCurrency(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-xs text-default-400 line-through">
                  {formatCurrency(product.oldPrice)}
                </span>
              )}
            </div>
          </div>
        </Card.Content>

        {/* Action */}
        <Card.Footer className="px-3.5 pb-3.5 pt-0">
          <Button
            className="w-full"
            size="sm"
            variant={outOfStock ? "secondary" : "primary"}
            isDisabled={outOfStock}
            onPress={() => addItem(product, 1)}
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>{outOfStock ? "Out of Stock" : "Add to Cart"}</span>
          </Button>
        </Card.Footer>
      </Card>
    </motion.div>
  );
}
