import type { Metadata } from "next";
import Link from "next/link";
import { currentDrop as drop } from "@/content/drops";
import { Placeholder } from "@/components/Placeholder";
import { DraftNote } from "@/components/DraftNote";

export const metadata: Metadata = { title: "The Experience", description: "The prize that comes with every Mosaics drop." };

export default function ExperiencePage() {
  const x = drop.experience;
  return (
    <div className="page experience">
      <header className="experience__hero">
        <Placeholder label={`${drop.destination}, from the water`} ratio="21 / 9" />
        <div className="experience__hero-copy">
          <p className="eyebrow">The Experience · Drop {drop.number} — {drop.destination}</p>
          <h1>{x.headline}</h1>
          <p>{x.summary}</p>
        </div>
      </header>
      {drop.draft ? <DraftNote>Draft: prize, mechanics and dates are placeholders and need legal review for Bahrain and every market we ship to before launch.</DraftNote> : null}

      <section className="x-grid">
        <div>
          <h2>What’s at stake</h2>
          <ul className="ticks">{x.prize.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div>
          <h2>How it works</h2>
          <ol className="steps">{x.howItWorks.map((s) => <li key={s}>{s}</li>)}</ol>
        </div>
      </section>

      <section className="x-imagery">
        {x.imagery.map((s) => (
          <figure key={s.title}>
            <Placeholder label={s.title} ratio="3 / 4" />
            <figcaption>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="x-grid">
        <div>
          <h2>Eligibility</h2>
          <ul className="ticks">{x.eligibility.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
        <div>
          <h2>Key dates</h2>
          <dl className="dates">
            {x.keyDates.map((d) => (
              <div key={d.label}><dt>{d.label}</dt><dd>{d.value}</dd></div>
            ))}
          </dl>
          <p>Full rules: <Link href="/legal/competition-rules">Competition terms and conditions</Link></p>
        </div>
      </section>

      <section className="x-enter">
        <h2>Register your entry</h2>
        <p className="muted">Entry codes open with the drop. You’ll find yours on the card inside the box.</p>
        <form className="form form--inline" aria-disabled="true">
          <label>
            <span>Entry code</span>
            <input name="code" placeholder="MOS-001-XXXX" disabled />
          </label>
          <button className="button" disabled>Opens with the drop</button>
        </form>
      </section>

      <section className="faq-list">
        <h2>Questions</h2>
        {x.faqs.map((f) => (
          <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </section>

      <section className="drop-experience">
        <p className="eyebrow">Your ticket</p>
        <h2>Every bottle of Drop {drop.number} is an entry.</h2>
        <Link href={`/drops/${drop.slug}`} className="button">Explore Drop {drop.number}</Link>
      </section>
    </div>
  );
}
