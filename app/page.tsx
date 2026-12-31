"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { fr } from "@/locales/fr";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { CONTACT, LOGO, PRESSKIT, SOCIALS } from "@/components/site/data";
import ui from "@/components/site/ui.module.css";
import styles from "./home.module.css";

/** Vidéo « Who is E-Tario » (fichier optimisé, format vertical 9:16). */
const WHOIS_VIDEO = "/epk/who-is-etario-v2.mp4";
const WHOIS_POSTER = "/epk/who-is-etario-v2-poster.jpg";

const SC_PARAMS = "&color=%23d58e4c&auto_play=true&hide_related=false&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false";
const sc = (id: string) => `https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A${id}${SC_PARAMS}`;

type Kind = "audio" | "video" | "interview";
type More = { id: string; kind: Kind; title: string; meta: string } & (
  | { type: "sc"; src: string }
  | { type: "yt"; videoId: string }
  | { type: "mp4"; src: string }
);

const MORE: More[] = [
  { id: "afro", kind: "audio", title: "Afro House Selection by E-Tario", meta: "2024", type: "sc", src: sc("2162991717") },
  { id: "edm", kind: "audio", title: "EDM Club Selection by E-Tario", meta: "2025", type: "sc", src: sc("2273673995") },
  { id: "peggy", kind: "video", title: "Peggy Gou – Nanana (E-Tario Remix)", meta: "2025", type: "yt", videoId: "9x81NCHbXhU" },
  { id: "almanach", kind: "video", title: "E-Tario @ Almanach Festival", meta: "Live", type: "mp4", src: "https://pub-23c7de8a0b4249ae88f17836c36cce74.r2.dev/videos/extrait-pjanoo-linkin.mp4" },
  { id: "funradio", kind: "interview", title: "E-Tario @ Fun Radio Bourgogne", meta: "2026", type: "mp4", src: "https://pub-23c7de8a0b4249ae88f17836c36cce74.r2.dev/videos/interview-fun-radio-part1.mp4" },
];

type TLItem = { period: string; title: string; description: string; bullets: string[] };

function Embed({ item }: { item: More }) {
  if (item.type === "sc") {
    return <iframe className={styles.embedAudio} src={item.src} title={item.title} allow="autoplay" loading="lazy" />;
  }
  if (item.type === "yt") {
    return (
      <iframe
        className={styles.embedVideo}
        src={`https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&rel=0`}
        title={item.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return <video src={item.src} controls autoPlay playsInline preload="metadata" aria-label={item.title} />;
}

export default function Home() {
  const { t, lang } = useTranslation();
  const h = t.home;
  const root = useRef<HTMLDivElement>(null);
  const [whoisOn, setWhoisOn] = useState(false);
  const [openMore, setOpenMore] = useState<string | null>(null);

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const els = root.current?.querySelectorAll<HTMLElement>(`.${styles.reveal}`);
    if (!els?.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.current?.classList.add(styles.ready);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add(styles.in); io.unobserve(e.target); }
      }),
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom, email, type, date, message }),
      });
      setStatus(res.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  };

  const timeline = t.timeline as TLItem[];
  // Le libellé suit la langue du visiteur ; la valeur envoyée par mail reste en français.
  const typeKeys = ["hotel", "rooftop", "club", "festival", "private", "other"] as const;
  const typeOptions = typeKeys.map((k) => ({
    value: fr.booking[`form_type_${k}` as const],
    label: t.booking[`form_type_${k}` as const],
  }));

  return (
    <div ref={root} className={styles.page}>
      <a href="#main" className={styles.skip}>{h.skip}</a>

      <SiteHeader home current="home" />

      <main id="main">
        {/* Hero */}
        <section id="top" className={styles.hero}>
          <div className={styles.heroCopy}>
            <div className={styles.heroMain}>
              <div className={`${styles.heroLogo} ${styles.rise} ${styles.d1}`}>
                <Image src={LOGO} alt="E-TARIO" width={1927} height={263} sizes="300px" />
              </div>
              <h1 className={`${styles.heroTitle} ${styles.rise} ${styles.d2}`}>
                {h.hero.line1}
                <span>{h.hero.line2}</span>
              </h1>
              <p className={`${styles.heroSub} ${styles.rise} ${styles.d3}`}>{h.hero.sub}</p>
              <div className={`${styles.heroActions} ${styles.rise} ${styles.d4}`}>
                <a className={`${ui.btn} ${ui.solidDark}`} href="#media">{h.hero.cta_music}</a>
                <a className={ui.btn} href="#contact">{h.hero.cta_booking}</a>
              </div>
            </div>
            <div className={styles.heroMeta}>
              <span>{h.hero.base}</span>
              <a className={styles.heroPress} href={PRESSKIT} download>
                {h.hero.presskit} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <Image src="/epk/sunset-portrait-hd.jpg" alt={h.hero.alt} fill preload quality={90} sizes="(max-width: 760px) 100vw, 900px" className={`${styles.cover} ${styles.heroImg}`} />
          </div>
        </section>

        <ul className={styles.strip} aria-label="Genres">
          {h.genres.map((g) => <li key={g}>{g}</li>)}
        </ul>

        {/* Who is E-Tario */}
        <section className={styles.whois} id="whois" aria-labelledby="whois-title">
          <div className={`${ui.wrap} ${styles.whoisGrid}`}>
            <div className={`${styles.whoisText} ${styles.reveal}`}>
              <div className={ui.eyebrow}>{h.whois.eyebrow}</div>
              <span className={ui.accent} />
              <h2 id="whois-title" className={styles.whoisTitle}>
                {h.whois.title[0]}
                <span>{h.whois.title[1]}</span>
              </h2>
              <p className={styles.whoisLead}>{h.whois.text}</p>
              <p className={styles.whoisNote}>{h.whois.note}</p>
              <div className={styles.whoisActions}>
                {!whoisOn && (
                  <button type="button" className={`${ui.btn} ${ui.solid}`} onClick={() => setWhoisOn(true)}>
                    <span aria-hidden="true">▶&nbsp;&nbsp;</span>{h.whois.play}
                  </button>
                )}
              </div>
            </div>
            <div className={`${styles.player} ${styles.reveal}`}>
              {whoisOn ? (
                <video
                  className={styles.playerFrame}
                  src={WHOIS_VIDEO}
                  poster={WHOIS_POSTER}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  aria-label={h.whois.frame_title}
                />
              ) : (
                <button type="button" className={styles.poster} onClick={() => setWhoisOn(true)} aria-label={h.whois.play_label}>
                  <Image src={WHOIS_POSTER} alt="" fill sizes="(max-width: 900px) 90vw, 420px" className={styles.cover} />
                  <span className={styles.posterShade} aria-hidden="true" />
                  <span className={styles.posterWho} aria-hidden="true">WHO IS</span>
                  <span className={styles.posterLogo}>
                    <Image src={LOGO} alt="" width={1927} height={263} sizes="340px" />
                  </span>
                  <span className={styles.posterPlay} aria-hidden="true">▶</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Media */}
        <section className={styles.section} id="media">
          <div className={ui.wrap}>
            <div className={`${styles.sectionTop} ${styles.reveal}`}>
              <div>
                <div className={ui.eyebrow}>{h.media.eyebrow}</div>
                <span className={ui.accent} />
                <h2 className={ui.h2}>{h.media.title}</h2>
              </div>
              <p>{h.media.intro}</p>
            </div>

            <div className={`${styles.mediaGrid} ${styles.reveal}`}>
              <a className={`${styles.card} ${styles.feature}`} href="https://www.youtube.com/watch?v=Y4scDZipvCU&t=150s" target="_blank" rel="noopener noreferrer" aria-label={h.media.items[0].label}>
                <Image src="/epk/live-set.jpg" alt={h.media.items[0].alt} fill sizes="(max-width: 900px) 100vw, 58vw" className={styles.cover} />
                <div className={styles.caption}>
                  <div><h3>{h.media.items[0].title}</h3><p>{h.media.items[0].meta}</p></div>
                  <span className={styles.play} aria-hidden="true">▶</span>
                </div>
              </a>
              <div className={styles.mediaStack}>
                <a className={`${styles.card} ${styles.small}`} href="https://www.youtube.com/watch?v=i67MKS6Vnz4" target="_blank" rel="noopener noreferrer" aria-label={h.media.items[1].label}>
                  <Image src="/epk/remix.jpg" alt={h.media.items[1].alt} fill sizes="(max-width: 900px) 100vw, 40vw" className={styles.cover} />
                  <div className={styles.caption}>
                    <div><h3>{h.media.items[1].title}</h3><p>{h.media.items[1].meta}</p></div>
                    <span className={styles.play} aria-hidden="true">▶</span>
                  </div>
                </a>
                <a className={`${styles.card} ${styles.small}`} href="https://www.instagram.com/p/Dg5ScRTtqAu/" target="_blank" rel="noopener noreferrer" aria-label={h.media.items[2].label}>
                  <Image src="/epk/martinique.jpg" alt={h.media.items[2].alt} fill sizes="(max-width: 900px) 100vw, 40vw" className={styles.cover} />
                  <div className={styles.caption}>
                    <div><h3>{h.media.items[2].title}</h3><p>{h.media.items[2].meta}</p></div>
                    <span className={styles.play} aria-hidden="true">▶</span>
                  </div>
                </a>
              </div>
            </div>

            <div className={styles.mediaLinks}>
              <a href="https://www.youtube.com/@E-TARIO" target="_blank" rel="noopener noreferrer">{h.media.youtube}</a>
              <a href="https://soundcloud.com/iametario" target="_blank" rel="noopener noreferrer">{h.media.soundcloud}</a>
            </div>

            <div className={`${styles.more} ${styles.reveal}`}>
              <h3 className={styles.moreTitle}>{h.media.more_title}</h3>
              <ul className={styles.moreList}>
                {MORE.map((item) => {
                  const open = openMore === item.id;
                  return (
                    <li key={item.id} className={styles.moreRow}>
                      <div className={styles.moreHead}>
                        <span className={styles.kind}>{h.media.kinds[item.kind]}</span>
                        <span className={styles.moreName}>
                          {item.title}
                          <span className={styles.moreMeta}>{item.meta}</span>
                        </span>
                        <button type="button" className={styles.mini} aria-expanded={open} aria-controls={`more-${item.id}`} onClick={() => setOpenMore(open ? null : item.id)}>
                          {open ? h.media.close : h.media.play}
                        </button>
                      </div>
                      {open && (
                        <div className={styles.embed} id={`more-${item.id}`}>
                          <Embed item={item} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Artist */}
        <section className={`${styles.section} ${styles.stone}`} id="artist">
          <div className={`${ui.wrap} ${styles.introGrid}`}>
            <div className={`${styles.introText} ${styles.reveal}`}>
              <div className={ui.eyebrow}>{h.artist.eyebrow}</div>
              <span className={ui.accent} />
              <h2 className={ui.h2}>{h.artist.title[0]}<br />{h.artist.title[1]}</h2>
              <p>{h.artist.p1}</p>
              <p>{h.artist.p2}</p>
              <p>{h.artist.p3}</p>
              <div className={styles.quote}>{h.artist.quote[0]}<br /><i>{h.artist.quote[1]}</i></div>
            </div>
            <figure className={`${styles.photo} ${styles.reveal}`}>
              <Image src="/epk/beach-dj.jpg" alt={h.artist.photo_alt} fill sizes="(max-width: 900px) 100vw, 40vw" className={`${styles.cover} ${styles.photoImg}`} />
            </figure>
          </div>
        </section>

        {/* Experience */}
        <section className={styles.section} id="experience">
          <div className={ui.wrap}>
            <div className={`${styles.sectionTop} ${styles.reveal}`}>
              <div>
                <div className={ui.eyebrow}>{h.experience.eyebrow}</div>
                <span className={ui.accent} />
                <h2 className={ui.h2}>{h.experience.title}</h2>
              </div>
              <a className={ui.btn} href={PRESSKIT} download>{h.experience.download}</a>
            </div>
            <div className={`${styles.highlightGrid} ${styles.reveal}`}>
              {h.experience.highlights.map((x) => (
                <div className={styles.highlight} key={x.label}>
                  <span className={styles.label}>{x.label}</span>
                  <strong>{x.value}</strong>
                  <span className={styles.meta}>{x.meta}</span>
                </div>
              ))}
            </div>
            <div className={`${styles.lists} ${styles.reveal}`}>
              {h.experience.lists.map((l) => (
                <div key={l.label}>
                  <span className={styles.label}>{l.label}</span>
                  <ul className={styles.listNames}>
                    {l.items.map((name) => <li key={name}>{name}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className={`${styles.offers} ${styles.reveal}`}>
              {h.experience.offers.map((o) => (
                <article key={o.title}><h3>{o.title}</h3><p>{o.text}</p></article>
              ))}
            </div>
          </div>
        </section>

        {/* Journey */}
        <section className={`${styles.section} ${styles.stone}`} id="journey">
          <div className={ui.wrap}>
            <div className={`${styles.sectionTop} ${styles.reveal}`}>
              <div>
                <div className={ui.eyebrow}>{h.journey.eyebrow}</div>
                <span className={ui.accent} />
                <h2 className={ui.h2}>{t.timeline_title}</h2>
              </div>
            </div>
            <ol className={`${styles.journeyGrid} ${styles.reveal}`}>
              {timeline.map((s) => (
                <li className={styles.step} key={s.period}>
                  <span className={styles.period}>{s.period}</span>
                  <h3>{s.title}</h3>
                  {s.description ? (
                    <p>{s.description}</p>
                  ) : (
                    <ul>
                      {s.bullets.map((b) => {
                        const [label, ...rest] = b.split(" : ");
                        return (
                          <li key={b}>
                            {rest.length ? <><strong>{label}</strong> : {rest.join(" : ")}</> : b}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section className={styles.contact} id="contact">
          <div className={`${ui.wrap} ${styles.contactGrid}`}>
            <div className={styles.reveal}>
              <div className={ui.eyebrow}>{h.contact.eyebrow}</div>
              <span className={ui.accent} />
              <h2>{h.contact.title[0]}<span>{h.contact.title[1]}</span></h2>
              <p className={styles.lead}>{h.contact.sub}</p>
              <div className={styles.contactList}>
                <a href={`mailto:${CONTACT.email}`}><span className={styles.kind}>{h.contact.email}</span><span>{CONTACT.email}</span></a>
                <a href={CONTACT.phoneHref}><span className={styles.kind}>{h.contact.phone}</span><span>{CONTACT.phone}</span></a>
                <a href={PRESSKIT} download><span className={styles.kind}>{h.contact.presskit}</span><span>{h.contact.presskit_cta}</span></a>
              </div>
              <div className={styles.socials}>
                {SOCIALS.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>)}
              </div>
            </div>

            <div className={`${styles.formWrap} ${styles.reveal}`}>
              {status === "ok" ? (
                <div className={styles.formOk} role="status">
                  <strong>{t.booking.success_title}</strong>
                  <p>{t.booking.success_text}</p>
                </div>
              ) : (
                <>
                  <h3 className={styles.formTitle}>{h.contact.form_title}</h3>
                  <form className={styles.form} onSubmit={submit}>
                    <div className={styles.field}>
                      <label htmlFor="b-nom">{t.booking.form_name}</label>
                      <input id="b-nom" type="text" value={nom} onChange={(e) => setNom(e.target.value)} required autoComplete="name" />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="b-email">{t.booking.form_email}</label>
                      <input id="b-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="b-type">{t.booking.form_type}</label>
                      <select id="b-type" value={type} onChange={(e) => setType(e.target.value)} required>
                        <option value="" disabled></option>
                        {typeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="b-date">{t.booking.form_date}</label>
                      <input id="b-date" type="text" value={date} onChange={(e) => setDate(e.target.value)} />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="b-msg">{t.booking.form_message}</label>
                      <textarea id="b-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} required />
                    </div>
                    <div className={styles.formActions}>
                      <button type="submit" className={`${ui.btn} ${ui.solid}`} disabled={status === "sending"}>
                        {status === "sending" ? t.booking.form_sending : t.booking.form_submit}
                      </button>
                      {status === "error" && <p className={styles.formNote} role="alert">{h.contact.form_error}</p>}
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
