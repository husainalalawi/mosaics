"use client";

import Link from "next/link";
import { useState } from "react";
import { getDrop } from "@/content/drops";
import { Bottle } from "@/components/Bottle";
import { useCart } from "@/lib/cart";
import { MAX_PER_LINE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { lines, ready, setQuantity, remove } = useCart();
  const [status, setStatus] = useState<{ busy: boolean; error?: string }>({ busy: false });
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
        <p className="eyebrow">Your bag</p>
        <h1>{ready && items.length === 0 ? "Your bag is empty." : "Ready for departure."}</h1>
      </header>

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
                  <p className="eyebrow">Drop {drop.number} — {drop.destination}</p>
                  <h2>{drop.fragrance.name}</h2>
                  <p className="muted">
                    {drop.fragrance.sizeMl} ml · {formatPrice(drop.fragrance.price.amount, drop.fragrance.price.currency)} each
                  </p>
                  <div className="line__controls">
                    <div className="qty" role="group" aria-label={`Quantity of ${drop.fragrance.name}`}>
                      <button type="button" onClick={() => setQuantity(drop.slug, quantity - 1)} aria-label="Decrease quantity">−</button>
                      <output>{quantity}</output>
                      <button type="button" onClick={() => setQuantity(drop.slug, quantity + 1)} aria-label="Increase quantity" disabled={quantity >= MAX_PER_LINE}>+</button>
                    </div>
                    <button type="button" className="link" onClick={() => remove(drop.slug)}>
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
