import Link from "next/link";
import { site } from "@/content/site";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <Wordmark />
        <p>{site.description}</p>
      </div>
      <div className="footer__cols">
        <div>
          <h3>Help</h3>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/track-order">Track an order</Link>
          <Link href="/legal/shipping-returns">Shipping and returns</Link>
        </div>
        <div>
          <h3>Follow</h3>
          {site.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
          <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
        </div>
        <div>
          <h3>Legal</h3>
          {site.legal.map((l) => (
            <Link key={l.slug} href={`/legal/${l.slug}`}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
      <p className="footer__fine">
        © {new Date().getFullYear()} Mosaics. Made in Bahrain. Map data ©{" "}
        <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> and Natural Earth.
      </p>
    </footer>
  );
}
