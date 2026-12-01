import type { Metadata } from "next";
import Link from "next/link";
import { drops } from "@/content/drops";
import { Bottle } from "@/components/Bottle";

export const metadata: Metadata = { title: "The Atlas", description: "Every Mosaics destination, past and present." };

export default function AtlasPage() {
  return (
    <div className="page atlas">
      <header className="page-head">
        <p className="eyebrow">The Atlas</p>
        <h1>Every destination, <em>chapter by chapter.</em></h1>
      </header>
      <ul className="atlas__grid">
        {drops.map((d) => (
          <li key={d.slug}>
            <Link href={`/drops/${d.slug}`} className="atlas__card" style={{ "--accent": d.theme.accent } as React.CSSProperties}>
              <span className="atlas__n">{d.number}</span>
              <Bottle drop={d} />
              <span className="atlas__dest">{d.destination}</span>
              <span className="atlas__coords">{d.coordinates[1].toFixed(2)}° N · {d.coordinates[0].toFixed(2)}° E</span>
              <span className="atlas__tag">{d.tagline}</span>
            </Link>
          </li>
        ))}
        <li>
          <div className="atlas__card atlas__card--next">
            <span className="atlas__n">{String(drops.length + 1).padStart(3, "0")}</span>
            <span className="atlas__unknown">?</span>
            <span className="atlas__dest">Undisclosed</span>
            <span className="atlas__tag">The next chapter is being written.</span>
          </div>
        </li>
      </ul>
    </div>
  );
}
