"use client";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";
import ui from "./ui.module.css";
import s from "./site.module.css";
import { CONTACT, LOGO, PRESSKIT, SOCIALS } from "./data";

/** Pied de page unique du site. */
export default function SiteFooter() {
  const { t } = useTranslation();
  const n = t.home.nav;
  const f = t.home.footer;

  return (
    <footer className={s.footer}>
      <div className={`${ui.wrap} ${s.footerInner}`}>
        <div className={s.footerBrand}>
          <Link href="/" className={`${s.logo} ${s.logoLight}`}>
            <Image src={LOGO} alt="E-TARIO" width={1927} height={263} sizes="128px" />
          </Link>
          <p className={s.footerTag}>{f.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className={s.footerTitle}>{f.explore}</h2>
          <ul className={s.footerList}>
            <li><Link href="/services">{n.services}</Link></li>
            <li><Link href="/formations">{n.pass}</Link></li>
            <li><Link href="/shop">{n.shop}</Link></li>
            <li><Link href="/contact">{f.contact_page}</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className={s.footerTitle}>{f.follow}</h2>
          <ul className={s.footerList}>
            {SOCIALS.map((x) => (
              <li key={x.name}><a href={x.href} target="_blank" rel="noopener noreferrer">{x.name}</a></li>
            ))}
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a href={PRESSKIT} download>{t.home.contact.presskit_cta}</a></li>
          </ul>
        </div>
      </div>
      <div className={`${ui.wrap} ${s.footerBar}`}>
        <span>© E-TARIO</span>
        <span>{f.base}</span>
      </div>
    </footer>
  );
}
