import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legalPages } from "@/content/legal";
import { DraftNote } from "@/components/DraftNote";

export function generateStaticParams() {
  return Object.keys(legalPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = legalPages[(await params).slug];
  return page ? { title: page.title } : {};
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = legalPages[(await params).slug];
  if (!page) notFound();
  return (
    <div className="page narrow legal">
      <header className="page-head">
        <p className="eyebrow">Legal</p>
        <h1>{page.title}</h1>
        <DraftNote>Outline only. To be written and reviewed by a lawyer before launch.</DraftNote>
      </header>
      {page.sections.map((s, i) => (
        <section key={s.h}>
          <h2>{i + 1}. {s.h}</h2>
          <p>{s.p}</p>
        </section>
      ))}
    </div>
  );
}
