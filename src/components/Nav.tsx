"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { currentDrop } from "@/content/drops";
import { useCart } from "@/lib/cart";
import { Wordmark } from "./Wordmark";

export function Nav() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const overLanding = pathname === "/";
  // The current drop leads the nav, so the product is always one tap away.
  const links = [{ href: `/drops/${currentDrop.slug}`, label: `Drop ${currentDrop.number}` }, ...site.nav];

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    // On the landing the bar stays clear over the journey and turns solid once the page scrolls past it.
    const onScroll = () => {
      const journey = overLanding ? document.querySelector<HTMLElement>(".journey") : null;
      const threshold = journey ? journey.offsetTop + journey.offsetHeight - window.innerHeight - 1 : 24;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [overLanding]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header className={`nav ${overLanding ? "nav--clear" : ""} ${scrolled ? "nav--solid" : ""} ${open ? "nav--open" : ""}`}>
      <Link href="/" className="nav__logo" aria-label="Mosaics home">
        <Wordmark />
      </Link>
      <nav className="nav__links" aria-label="Main">
        {links.map((item) => (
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
