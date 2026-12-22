"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import ui from "./ui.module.css";
import s from "./site.module.css";
import { LOGO } from "./data";

export type NavKey = "home" | "services" | "formations" | "shop" | "contact";

/**
 * En-tête unique du site.
 * - `home` : page d'accueil (ancres internes, bascule FR/EN, bouton Booking → #contact).
 * - `current` : page active, pour le soulignement et aria-current.
 */
export default function SiteHeader({ current, home = false }: { current?: NavKey; home?: boolean }) {
  const { t, lang, setLang } = useTranslation();
  const n = t.home.nav;
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const page = (href: string, key: NavKey, label: string) => (
    <Link href={href} aria-current={current === key ? "page" : undefined} onClick={close}>{label}</Link>
  );

  return (
    <header className={s.header}>
      <nav className={s.nav} aria-label="Main navigation">
        {home ? (
          <a href="#top" className={s.logo} onClick={close}>
            <Image src={LOGO} alt="E-TARIO" width={1927} height={263} sizes="150px" />
          </a>
        ) : (
          <Link href="/" className={s.logo} onClick={close}>
            <Image src={LOGO} alt="E-TARIO" width={1927} height={263} sizes="150px" />
          </Link>
        )}

        <button
          type="button"
          className={s.menuBtn}
          aria-expanded={open}
          aria-controls="site-links"
          aria-label={open ? t.home.menu_close : t.home.menu_open}
          onClick={() => setOpen(!open)}
        >
          {open ? t.home.media.close : t.home.menu}
        </button>

        <div id="site-links" className={`${s.navlinks} ${open ? s.open : ""}`}>
          {home ? (
            <>
              <a href="#media" onClick={close}>{n.media}</a>
              <a href="#artist" onClick={close}>{n.artist}</a>
              <a href="#experience" onClick={close}>{n.experience}</a>
              <span className={s.navSep} aria-hidden="true" />
            </>
          ) : (
            <>
              {page("/", "home", t.nav.perform)}
              <span className={s.navSep} aria-hidden="true" />
            </>
          )}
          {page("/services", "services", n.services)}
          {page("/formations", "formations", n.pass)}
          {page("/shop", "shop", n.shop)}
          {!home && page("/contact", "contact", t.nav.contact)}

          {home && (
            <div className={s.lang} role="group" aria-label="Language">
              <button type="button" aria-pressed={lang === "fr"} onClick={() => setLang("fr")}>FR</button>
              <span aria-hidden="true">/</span>
              <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            </div>
          )}

          {home ? (
            <a data-btn href="#contact" className={`${ui.btn} ${ui.solidDark} ${ui.sm} ${s.bookingLink}`} onClick={close}>{n.booking}</a>
          ) : (
            <Link data-btn href="/#contact" className={`${ui.btn} ${ui.solidDark} ${ui.sm} ${s.bookingLink}`} onClick={close}>{n.booking}</Link>
          )}
        </div>
      </nav>
    </header>
  );
}
