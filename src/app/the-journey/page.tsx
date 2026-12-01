import type { Metadata } from "next";
import Link from "next/link";
import { drops } from "@/content/drops";
import { Placeholder } from "@/components/Placeholder";
import { DraftNote } from "@/components/DraftNote";

export const metadata: Metadata = { title: "The Journey", description: "What Mosaics is, why it exists, and how the drops work." };

export default function JourneyPage() {
  return (
    <div className="page journal">
      <header className="page-head">
        <p className="eyebrow">The Journey</p>
        <h1>
          We bottle places.
          <br />
          <em>One destination at a time.</em>
        </h1>
        <DraftNote />
      </header>

      <section className="journal__entry">
        <span className="journal__n">I.</span>
        <div>
          <h2>Our story</h2>
          <p>
            Mosaics began with a simple observation: the memories that stay with us longest are carried by scent. The
            salt on a harbour wall. Coffee poured in a souq. Jasmine sold by the string on a hot evening. Smell one of
            them again, years later, and you are back there.
          </p>
          <p>
            So we set out to make fragrances that work like travel. Each one starts with a real place, its landscape,
            its history and its people, and turns it into something you can wear. A mosaic is many small pieces making
            one picture. Every drop adds a piece.
          </p>
        </div>
        <Placeholder label="Founders' notebook" ratio="4 / 5" tone="light" />
      </section>

      <section className="journal__entry">
        <span className="journal__n">II.</span>
        <div>
          <h2>How the drops work</h2>
          <ol className="steps">
            <li><strong>A destination is chosen.</strong> We travel there, collect stories and materials, and work with a perfumer to translate it.</li>
            <li><strong>One fragrance is released.</strong> Each drop is a single eau de parfum, made in a limited run and numbered in sequence.</li>
            <li><strong>An experience comes with it.</strong> Every bottle is a chance to travel to the destination yourself.</li>
            <li><strong>Then we move on.</strong> When a drop closes, it joins The Atlas and the next destination is revealed.</li>
          </ol>
        </div>
      </section>

      <section className="journal__entry">
        <span className="journal__n">III.</span>
        <div>
          <h2>Past and present destinations</h2>
          <ul className="destinations">
            {drops.map((d) => (
              <li key={d.slug}>
                <Link href={`/drops/${d.slug}`}>
                  <span className="destinations__n">{d.number}</span>
                  <span className="destinations__name">{d.destination}</span>
                  <span className="destinations__status">{d.status === "live" ? "Now open" : d.status === "upcoming" ? "Coming soon" : "Archived"}</span>
                </Link>
              </li>
            ))}
            <li className="destinations__next">
              <span className="destinations__n">{String(drops.length + 1).padStart(3, "0")}</span>
              <span className="destinations__name">Undisclosed</span>
              <span className="destinations__status">Next chapter</span>
            </li>
          </ul>
          <p>
            <Link href="/atlas">Open The Atlas</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
