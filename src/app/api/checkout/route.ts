import { NextResponse } from "next/server";
import { getDrop } from "@/content/drops";
import { createCheckout, shopifyConfigured } from "@/lib/shopify";
import { MAX_PER_LINE } from "@/lib/constants";

// Turns the browser bag into a Shopify cart and returns Shopify's hosted checkout URL.
// Prices, taxes, shipping and payment (Tap / BenefitPay / cards / Apple Pay) are all handled by Shopify.
export async function POST(req: Request) {
  if (!shopifyConfigured()) {
    return NextResponse.json({ error: "Checkout isn't connected yet." }, { status: 503 });
  }
  const body = await req.json().catch(() => null);
  const input: unknown[] = Array.isArray(body?.lines) ? body.lines : [];
  const lines = input.flatMap((l) => {
    const line = l as { slug?: unknown; quantity?: unknown };
    const drop = typeof line.slug === "string" ? getDrop(line.slug) : undefined;
    const quantity = Math.min(MAX_PER_LINE, Math.max(0, Math.floor(Number(line.quantity) || 0)));
    if (!drop?.shopifyVariantId || drop.status !== "live" || quantity === 0) return [];
    return [{ merchandiseId: drop.shopifyVariantId, quantity }];
  });
  if (lines.length === 0) return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
  try {
    return NextResponse.json({ checkoutUrl: await createCheckout(lines) });
  } catch (err) {
    console.error("checkout failed", err);
    return NextResponse.json({ error: "We couldn't start checkout. Please try again." }, { status: 502 });
  }
}
