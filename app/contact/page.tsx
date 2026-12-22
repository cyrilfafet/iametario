"use client";
import Link from "next/link";
import { useState } from "react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { CONTACT, SOCIALS } from "@/components/site/data";
import ui from "@/components/site/ui.module.css";

const field =
  "w-full bg-transparent border-0 border-b border-zinc-300 px-0 py-3 text-base text-ink placeholder-zinc-400 rounded-none transition-colors hover:border-orange focus:border-orange focus:outline-none";
const label = "block text-[.68rem] font-medium tracking-[.16em] uppercase text-zinc-500";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("/api/contact", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) setSent(true);
      else setError(true);
    } catch {
      setError(true);
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex flex-col bg-paper text-ink">
      <SiteHeader current="contact" />

      <section className="flex-1 py-16 md:py-28">
        <div className={`${ui.wrap} grid gap-14 md:grid-cols-[1fr_1.05fr] md:gap-[7vw]`}>
          <div>
            <div className={ui.eyebrow}>Contact</div>
            <span className={ui.accent} />
            <h1 className={ui.h1}>Bonjour.</h1>
            <p className="mt-6 max-w-md text-zinc-500">
              Une question, un projet, une collaboration : je réponds sous 48 h. Pour une date, le formulaire de booking est sur la{" "}
              <Link href="/#contact" className="underline underline-offset-4 hover:text-orange-ink">page d&apos;accueil</Link>.
            </p>

            <div className="mt-10 border-t border-line">
              <a href={`mailto:${CONTACT.email}`} className="flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:text-orange-ink">
                <span className="text-[.7rem] tracking-[.16em] uppercase text-zinc-500">Email</span>
                <span>{CONTACT.email}</span>
              </a>
              <a href={CONTACT.phoneHref} className="flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:text-orange-ink">
                <span className="text-[.7rem] tracking-[.16em] uppercase text-zinc-500">Téléphone</span>
                <span>{CONTACT.phone}</span>
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-orange-ink">{s.name}</a>
              ))}
            </div>
          </div>

          <div className="border border-line bg-white/40 p-7 md:p-10">
            {sent ? (
              <div role="status">
                <p className="mb-2 text-xl font-medium text-orange-ink">Message reçu ✓</p>
                <p className="text-zinc-500">Merci ! Je vous réponds dans les meilleurs délais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <input type="hidden" name="source" value="contact" />
                <div>
                  <label htmlFor="c-nom" className={label}>Votre nom</label>
                  <input id="c-nom" name="nom" type="text" required autoComplete="name" className={field} />
                </div>
                <div>
                  <label htmlFor="c-email" className={label}>Votre email</label>
                  <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
                </div>
                <div>
                  <label htmlFor="c-sujet" className={label}>Sujet</label>
                  <input id="c-sujet" name="prestation" type="text" required className={field} />
                </div>
                <div>
                  <label htmlFor="c-msg" className={label}>Votre message</label>
                  <textarea id="c-msg" name="description" rows={5} required className={`${field} resize-none`} />
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <button type="submit" disabled={loading} className={`${ui.btn} ${ui.solidDark}`}>
                    {loading ? "Envoi…" : "Envoyer"}
                  </button>
                  {error && (
                    <p role="alert" className="text-sm text-orange-ink">
                      L&apos;envoi a échoué. Réessayez ou écrivez-moi à {CONTACT.email}.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
