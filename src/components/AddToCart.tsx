"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { MAX_PER_LINE } from "@/lib/constants";

export function AddToCart({ slug, available }: { slug: string; available: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!available) return <p className="muted">This drop is no longer available.</p>;
  return (
    <div className="atc">
      <div className="qty" role="group" aria-label="Quantity">
        <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" disabled={qty <= 1}>−</button>
        <output aria-live="polite">{qty}</output>
        <button type="button" onClick={() => setQty((q) => Math.min(MAX_PER_LINE, q + 1))} aria-label="Increase quantity" disabled={qty >= MAX_PER_LINE}>+</button>
      </div>
      <button
        type="button"
        className="button button--solid"
        onClick={() => {
          add(slug, qty);
          setAdded(true);
        }}
      >
        Add to bag
      </button>
      <p className="atc__status" aria-live="polite">
        {added ? (
          <>
            Added to your bag. <Link href="/cart">View bag</Link>
          </>
        ) : null}
      </p>
    </div>
  );
}
