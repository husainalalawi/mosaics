"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MAX_PER_LINE } from "./constants";

export type CartLine = { slug: string; quantity: number };

type CartState = {
  lines: CartLine[];
  count: number;
  ready: boolean;
  add: (slug: string, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartState | null>(null);
const KEY = "mosaics.cart.v1";

// The bag lives in the browser. At checkout it is handed to Shopify, which owns the order from there.
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setLines(saved.filter((l) => typeof l?.slug === "string" && l.quantity > 0));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    const q = Math.max(0, Math.min(MAX_PER_LINE, Math.round(quantity)));
    setLines((prev) => {
      const rest = prev.filter((l) => l.slug !== slug);
      if (q === 0) return rest;
      const exists = prev.some((l) => l.slug === slug);
      return exists ? prev.map((l) => (l.slug === slug ? { ...l, quantity: q } : l)) : [...prev, { slug, quantity: q }];
    });
  }, []);

  const add = useCallback(
    (slug: string, quantity = 1) =>
      setLines((prev) => {
        const current = prev.find((l) => l.slug === slug)?.quantity ?? 0;
        const q = Math.min(MAX_PER_LINE, current + quantity);
        return current ? prev.map((l) => (l.slug === slug ? { ...l, quantity: q } : l)) : [...prev, { slug, quantity: q }];
      }),
    [],
  );

  const value = useMemo<CartState>(
    () => ({
      lines,
      ready,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      add,
      setQuantity,
      remove: (slug) => setLines((prev) => prev.filter((l) => l.slug !== slug)),
      clear: () => setLines([]),
    }),
    [lines, ready, add, setQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
