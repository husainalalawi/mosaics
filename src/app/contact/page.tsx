import type { Metadata } from "next";
import { site } from "@/content/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Mosaics." };

export default function ContactPage() {
  return (
    <div className="page contact">
      <header className="page-head">
        <p className="eyebrow">Contact</p>
        <h1>Get in touch.</h1>
        <p>We usually reply within one working day.</p>
      </header>
      <div className="contact__layout">
        <ContactForm to={site.supportEmail} />
        <aside>
          <h2>Email</h2>
          <p><a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a></p>
          <h2>Follow the journey</h2>
          <ul className="plain">
            {site.social.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
