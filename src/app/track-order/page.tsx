import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Track an order" };

// Shopify sends each customer an order status page and a tracking link by email.
// When customer accounts are switched on, set NEXT_PUBLIC_SHOPIFY_ACCOUNT_URL to let people look orders up here.
export default function TrackOrderPage() {
  const accountUrl = process.env.NEXT_PUBLIC_SHOPIFY_ACCOUNT_URL;
  return (
    <div className="page narrow">
      <header className="page-head">
        <p className="eyebrow">Order tracking</p>
        <h1>Where is my order?</h1>
      </header>
      <ol className="steps">
        <li>Your order confirmation email includes a link to your order status page.</li>
        <li>When your parcel ships, we email you the tracking number and a live tracking link.</li>
        <li>Can’t find the emails? Check your spam folder, or look the order up below.</li>
      </ol>
      <p>
        {accountUrl ? (
          <a className="button button--solid" href={accountUrl}>Look up my order</a>
        ) : (
          <Link className="button" href="/contact">Ask us about your order</Link>
        )}
      </p>
    </div>
  );
}
