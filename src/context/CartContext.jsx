"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);

function getInitialCart() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("vendora_cart") || "[]");
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(getInitialCart);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    localStorage.setItem("vendora_cart", JSON.stringify(items));
  }, [items]);

  const addItem = (product, qty = 1) => {
    if (!product || product.stock <= 0) return;
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        const nextQty = Math.min(existing.quantity + qty, product.stock);
        return prev.map((i) => (i.id === product.id ? { ...i, quantity: nextQty } : i));
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          stock: product.stock,
          image: product.image,
          vendorId: product.vendorId,
          vendorName: product.vendor?.name || "Vendora Seller",
          quantity: Math.min(qty, product.stock),
        },
      ];
    });
  };

  const updateQuantity = (productId, nextQty) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === productId ? { ...i, quantity: Math.max(1, Math.min(nextQty, i.stock)) } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (productId) => {
    setItems((prev) => prev.filter((i) => i.id !== productId));
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        cartCount,
        appliedCoupon,
        setAppliedCoupon,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
