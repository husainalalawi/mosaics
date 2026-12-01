import Link from "next/link";
import { Journey } from "@/components/Journey";
import { currentDrop } from "@/content/drops";

export default function Home() {
  return (
    <>
      <Journey drop={currentDrop} />
      <section className="pillars">
        <div>
          <span className="pillars__n">01</span>
          <h3>One destination</h3>
          <p>Every drop begins with a place: its coast, its markets, its people and its stories.</p>
        </div>
        <div>
          <span className="pillars__n">02</span>
          <h3>One fragrance</h3>
          <p>We translate that place into a single eau de parfum, made in a limited run.</p>
        </div>
        <div>
          <span className="pillars__n">03</span>
          <h3>One experience</h3>
          <p>
            Each drop comes with a chance to travel there yourself. <Link href="/the-experience">See the experience</Link>
          </p>
        </div>
      </section>
    </>
  );
}
