"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@heroui/react";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/format";
import { getCustomerAccountSnapshotAction } from "@/actions/account.actions";

const emptySubscribe = () => () => {};

export default function CustomerWishlistPage() {
  const { user } = useAuth();
  const { wishlistIds, toggleWishlist } = useWishlist();
  const { addItem } = useCart();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomerAccountSnapshotAction(
      user?.id || "user-cust-1",
      wishlistIds,
    ).then((res) => {
      setProducts(res.wishlistProducts);
      setLoading(false);
    });
  }, [user?.id, wishlistIds]);

  if (!mounted || loading) {
    return <div className="h-72 rounded-2xl bg-default-200 animate-pulse" />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          My Wishlist ({products.length})
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Save products for later and move them to your cart anytime
        </p>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-divider bg-content1 p-12 text-center space-y-3">
          <Heart className="h-10 w-10 text-default-400 mx-auto" />
          <p className="font-semibold">Your wishlist is empty</p>
          <Link href="/shop">
            <Button size="sm" variant="primary">
              Explore Products
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl border border-divider bg-content1 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/product/${product.id}`}
                  className="block relative aspect-square w-full bg-default-100"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </Link>
                <div className="p-4 space-y-1">
                  <Link
                    href={`/product/${product.id}`}
                    className="font-semibold text-sm hover:text-primary line-clamp-2"
                  >
                    {product.name}
                  </Link>
                  <p className="font-bold text-base">
                    {formatCurrency(product.price)}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 flex items-center gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  className="flex-1"
                  isDisabled={product.stock <= 0}
                  onPress={() => {
                    addItem(product, 1);
                    toggleWishlist(product.id);
                  }}
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  <span>
                    {product.stock > 0 ? "Move to Cart" : "Out of Stock"}
                  </span>
                </Button>
                <Button
                  isIconOnly
                  size="sm"
                  variant="secondary"
                  aria-label="Remove from wishlist"
                  onPress={() => toggleWishlist(product.id)}
                  className="text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
