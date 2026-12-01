"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { useCart } from "@/lib/cart";
import { Wordmark } from "./Wordmark";

export function Nav() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overLanding = pathname === "/";
  return (
    <header className={`nav ${overLanding ? "nav--clear" : ""} ${scrolled && !overLanding ? "nav--solid" : ""} ${open ? "nav--open" : ""}`}>
      <Link href="/" className="nav__logo" aria-label="Mosaics home">
        <Wordmark />
      </Link>
      <nav className="nav__links" aria-label="Main">
        {site.nav.map((item) => (
          <Link key={item.href} href={item.href} aria-current={pathname.startsWith(item.href) ? "page" : undefined}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="nav__actions">
        <Link href="/cart" className="nav__bag" aria-label={`Bag, ${count} item${count === 1 ? "" : "s"}`}>
          Bag{ready && count > 0 ? <span className="nav__count">{count}</span> : null}
        </Link>
        <button className="nav__menu" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
