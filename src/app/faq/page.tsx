import type { Metadata } from "next";
import Link from "next/link";
import { faqGroups } from "@/content/faq";
import { DraftNote } from "@/components/DraftNote";

export const metadata: Metadata = { title: "FAQ", description: "Answers about fragrances, orders, shipping and The Experience." };

export default function FaqPage() {
  return (
    <div className="page narrow">
      <header className="page-head">
        <p className="eyebrow">FAQ</p>
        <h1>The essentials.</h1>
        <DraftNote />
      </header>
      {faqGroups.map((g) => (
        <section key={g.title} className="faq-list">
          <h2>{g.title}</h2>
          {g.items.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </section>
      ))}
      <p>Still curious? <Link href="/contact">Get in touch</Link>.</p>
    </div>
  );
}
