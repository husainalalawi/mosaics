"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getDrop } from "@/content/drops";
import { Bottle } from "@/components/Bottle";
import { useCart } from "@/lib/cart";
import { MAX_PER_LINE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { lines, ready, setQuantity, remove } = useCart();
  const [status, setStatus] = useState<{ busy: boolean; error?: string }>({ busy: false });
  // The last line taken out of the bag, so a slip can be undone for a few seconds.
  const [removed, setRemoved] = useState<{ slug: string; name: string; quantity: number } | null>(null);
  const undoRef = useRef<HTMLButtonElement>(null);
  const [holdUndo, setHoldUndo] = useState(false);
  useEffect(() => {
    // The removed line's button is gone, so keyboard focus moves to Undo instead of falling to the page.
    if (removed) undoRef.current?.focus({ preventScroll: true });
  }, [removed]);
  useEffect(() => {
    if (!removed || holdUndo) return;
    const t = window.setTimeout(() => setRemoved(null), 15000);
    return () => window.clearTimeout(t);
  }, [removed, holdUndo]);
  const removeLine = (slug: string, name: string, quantity: number) => {
    remove(slug);
    setRemoved({ slug, name, quantity });
  };
  const items = lines.flatMap((l) => {
    const drop = getDrop(l.slug);
    return drop ? [{ ...l, drop }] : [];
  });
  const currency = items[0]?.drop.fragrance.price.currency ?? "BHD";
  const subtotal = items.reduce((s, i) => s + i.drop.fragrance.price.amount * i.quantity, 0);

  async function checkout() {
    setStatus({ busy: true });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const data = await res.json();
      if (!res.ok || !data.checkoutUrl) throw new Error(data.error ?? "Checkout is unavailable.");
      window.location.href = data.checkoutUrl;
    } catch (err) {
      setStatus({ busy: false, error: (err as Error).message });
    }
  }

  return (
    <div className="page cart">
      <header className="page-head">
        <h1>{ready && items.length === 0 ? "Your bag is empty." : "Ready for departure."}</h1>
      </header>
      <p className="cart__undo" role="status">
        {removed ? (
          <>
            Removed {removed.name} from your bag.{" "}
            <button
              ref={undoRef}
              type="button"
              className="link"
              onFocus={() => setHoldUndo(true)}
              onBlur={() => setHoldUndo(false)}
              onMouseEnter={() => setHoldUndo(true)}
              onMouseLeave={() => setHoldUndo(false)}
              onClick={() => {
                setHoldUndo(false);
                setQuantity(removed.slug, removed.quantity);
                setRemoved(null);
              }}
            >
              Undo
            </button>
          </>
        ) : null}
      </p>

      {!ready ? null : items.length === 0 ? (
        <p>
          <Link href="/drops/bahrain" className="button">
            Explore Drop 001
          </Link>
        </p>
      ) : (
        <div className="cart__layout">
          <ul className="cart__lines">
            {items.map(({ drop, quantity }) => (
              <li key={drop.slug} className="line">
                <Link href={`/drops/${drop.slug}`} className="line__img">
                  <Bottle drop={drop} />
                </Link>
                <div className="line__info">
                  <h2>{drop.fragrance.name}</h2>
                  <p className="muted">
                    Drop {drop.number} · {drop.destination} · {drop.fragrance.sizeMl} ml · {formatPrice(drop.fragrance.price.amount, drop.fragrance.price.currency)} each
                  </p>
                  <div className="line__controls">
                    <div className="qty" role="group" aria-label={`Quantity of ${drop.fragrance.name}`}>
                      <button type="button" onClick={() => (quantity <= 1 ? removeLine(drop.slug, drop.fragrance.name, quantity) : setQuantity(drop.slug, quantity - 1))} aria-label="Decrease quantity">−</button>
                      <output>{quantity}</output>
                      <button type="button" onClick={() => setQuantity(drop.slug, quantity + 1)} aria-label="Increase quantity" disabled={quantity >= MAX_PER_LINE}>+</button>
                    </div>
                    <button type="button" className="link" onClick={() => removeLine(drop.slug, drop.fragrance.name, quantity)}>
                      Remove
                    </button>
                  </div>
                </div>
                <p className="line__total">{formatPrice(drop.fragrance.price.amount * quantity, drop.fragrance.price.currency)}</p>
              </li>
            ))}
          </ul>

          <aside className="summary" aria-label="Order summary">
            <dl>
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal, currency)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>Calculated at checkout</dd>
              </div>
              <div className="summary__total">
                <dt>Total</dt>
                <dd>{formatPrice(subtotal, currency)}</dd>
              </div>
            </dl>
            <p className="muted small">Delivery options and rates for Bahrain, the GCC and international are shown at checkout.</p>
            <button type="button" className="button button--solid button--block" onClick={checkout} disabled={status.busy}>
              {status.busy ? "Opening checkout…" : "Proceed to checkout"}
            </button>
            {status.error ? <p className="error" role="alert">{status.error}</p> : null}
            <p className="muted small">Secure checkout. Pay with BenefitPay, debit or credit card, or Apple Pay.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
