import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { drops, getDrop } from "@/content/drops";
import { Bottle } from "@/components/Bottle";
import { Placeholder } from "@/components/Placeholder";
import { AddToCart } from "@/components/AddToCart";
import { DraftNote } from "@/components/DraftNote";
import { formatPrice } from "@/lib/format";

// One template for every drop. All content comes from src/content/drops/<slug>.ts.
export function generateStaticParams() {
  return drops.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const drop = getDrop((await params).slug);
  if (!drop) return {};
  return { title: `${drop.fragrance.name} — Drop ${drop.number}: ${drop.destination}`, description: drop.fragrance.shortDescription };
}

export default async function DropPage({ params }: { params: Promise<{ slug: string }> }) {
  const drop = getDrop((await params).slug);
  if (!drop) notFound();
  const f = drop.fragrance;
  const style = { "--accent": drop.theme.accent, "--accent-soft": drop.theme.accentSoft, "--sea": drop.theme.sea } as React.CSSProperties;

  return (
    <article className="drop" style={style}>
      {/* 1. Product hero */}
      <section className="drop-hero">
        <div className="drop-hero__media">
          <div className="drop-hero__stage">
            {/* Pairs with the landing journey's reveal bottle for the shared-element transition. */}
            <ViewTransition name={`bottle-${drop.slug}`} share="bottle-morph" default="none">
              <Bottle drop={drop} />
            </ViewTransition>
          </div>
          <div className="drop-hero__thumbs">
            <Placeholder label="Bottle, side" ratio="1 / 1" />
            <Placeholder label="Box and card" ratio="1 / 1" />
            <Placeholder label="On the skin" ratio="1 / 1" />
          </div>
        </div>
        <div className="drop-hero__info">
          <p className="eyebrow">
            Drop {drop.number} — {drop.destination}
          </p>
          <h1>{f.name}</h1>
          <p className="drop-hero__desc">{f.shortDescription}</p>
          <p className="drop-hero__price">
            {formatPrice(f.price.amount, f.price.currency)} <span>· Eau de parfum · {f.sizeMl} ml</span>
          </p>
          <AddToCart slug={drop.slug} available={drop.status === "live"} />
          <ul className="drop-hero__assurances">
            <li>Ships from Bahrain</li>
            <li>Every bottle is an entry to The Experience</li>
          </ul>
          {drop.draft ? <DraftNote>Draft: name, notes and price are placeholders.</DraftNote> : null}
        </div>
      </section>

      {/* 2. The scent */}
      <section className="drop-scent">
        <header className="section-head">
          <p className="eyebrow">The scent</p>
          <h2>{f.profile}</h2>
        </header>
        <div className="notes">
          {(["top", "heart", "base"] as const).map((tier) => (
            <div key={tier} className="notes__tier">
              <h3>{tier} notes</h3>
              <ul>
                {f.notes[tier].map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="drop-scent__prose">
          <div>
            <h3>Character</h3>
            <p>{f.character}</p>
          </div>
          <div>
            <h3>Inspiration</h3>
            <p>{f.inspiration}</p>
          </div>
          <div>
            <h3>Made for</h3>
            <p>{f.forWhom}</p>
          </div>
        </div>
      </section>

      {/* 3. The story behind the drop */}
      <section className="drop-story">
        <header className="section-head">
          <p className="eyebrow">The story behind the drop</p>
          <h2>{drop.story.lead}</h2>
        </header>
        <div className="drop-story__grid">
          {drop.story.sections.map((s, i) => (
            <div key={s.title} className="story-card">
              <Placeholder label={s.title} ratio={i % 2 ? "1 / 1" : "4 / 3"} tone="light" />
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. The experience */}
      <section className="drop-experience">
        <p className="eyebrow">The experience</p>
        <h2>{drop.experience.headline}</h2>
        <p>{drop.experience.summary}</p>
        <Link href="/the-experience" className="button">
          Discover the experience
        </Link>
      </section>

      {/* 5. Additional information */}
      <section className="drop-details">
        <details>
          <summary>Ingredients</summary>
          <p>{f.ingredients}</p>
        </details>
        <details>
          <summary>Bottle</summary>
          <ul>
            {f.bottle.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </details>
        <details>
          <summary>Shipping and delivery</summary>
          <p>
            We ship from Bahrain. Delivery within Bahrain takes 1–2 working days; GCC 3–5; international 5–10. Rates are
            shown at checkout. <Link href="/legal/shipping-returns">Full shipping policy</Link>
          </p>
        </details>
        <details>
          <summary>Returns</summary>
          <p>
            Unopened bottles can be returned within 14 days of delivery. <Link href="/legal/shipping-returns">Returns policy</Link>
          </p>
        </details>
      </section>
    </article>
  );
}
