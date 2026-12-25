"use client";

import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from "react";
import type { CartItem } from "@/lib/types";
import { isKnownCartItem } from "@/lib/catalog";
import { toast } from "sonner";

export type AppliedCoupon = {
  code: string;
  discountAmount: number;
  message: string;
};

type CartContextType = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
  mounted: boolean;
  appliedCoupon: AppliedCoupon | null;
  setAppliedCoupon: (coupon: AppliedCoupon | null) => void;
};

const CartContext = createContext<CartContextType>(null!);

export function useCart(): CartContextType {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

const STORAGE_KEY = "mrittika_cart";
const COUPON_KEY = "mrittika_coupon";

function readStorage(): { items: CartItem[]; removed: boolean } {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return { items: [], removed: false };
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return { items: [], removed: false };
    const items = parsed.filter(
      (item): item is CartItem =>
        !!item && typeof item === "object" && isKnownCartItem(item)
    );
    return { items, removed: items.length !== parsed.length };
  } catch {
    return { items: [], removed: false };
  }
}

function readCouponStorage(): AppliedCoupon | null {
  try {
    const stored = localStorage.getItem(COUPON_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // ignore
  }
  return null;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCouponState] = useState<AppliedCoupon | null>(null);
  const [mounted, setMounted] = useState(false);
  const prunedOnce = useRef(false);

  useEffect(() => {
    const { items, removed } = readStorage();
    setItems(items);
    setAppliedCouponState(readCouponStorage());
    setMounted(true);
    if (removed && !prunedOnce.current) {
      prunedOnce.current = true;
      toast("An item in your cart is no longer available and was removed.");
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, mounted]);

  useEffect(() => {
    if (mounted) {
      if (appliedCoupon) {
        localStorage.setItem(COUPON_KEY, JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem(COUPON_KEY);
      }
    }
  }, [appliedCoupon, mounted]);

  const addItem = useCallback((item: CartItem) => {
    setItems((prev) => {
      const lineId = item.lineId || `${item.id}-${item.variantKey || "default"}`;
      const existing = prev.find((i) => i.lineId === lineId);
      if (existing) {
        return prev.map((i) =>
          i.lineId === lineId ? { ...i, qty: i.qty + 1, lineId } : i
        );
      }
      return [...prev, { ...item, lineId }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.lineId !== id && i.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty < 1) {
      setItems((prev) => prev.filter((i) => i.lineId !== id && i.id !== id));
      return;
    }
    setItems((prev) => prev.map((i) => (i.lineId === id || i.id === id ? { ...i, qty } : i)));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setAppliedCouponState(null);
  }, []);

  const setAppliedCoupon = useCallback((coupon: AppliedCoupon | null) => {
    setAppliedCouponState(coupon);
  }, []);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQty, clearCart, total, count, mounted, appliedCoupon, setAppliedCoupon }}
    >
      {children}
    </CartContext.Provider>
  );
}
