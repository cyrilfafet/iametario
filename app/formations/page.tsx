"use client";
import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import ui from "@/components/site/ui.module.css";

export default function Formations() {
  return (
    <main className="min-h-screen bg-paper text-ink flex flex-col">
      <SiteHeader current="formations" />

      <div className="flex-1 px-6 py-16 md:py-24 max-w-3xl mx-auto w-full">

        {/* En-tête */}
        <div className="mb-14 flex flex-col md:flex-row md:items-center gap-8">
          <div className="flex-shrink-0 md:w-56">
            <img
              src="/formations-portrait.jpg"
              alt="E-Tario"
              className="w-full md:w-56 object-cover object-top"
              style={{ aspectRatio: "3/4", maxHeight: 280 }}
            />
          </div>
          <div className="flex-1">
            <div className={ui.eyebrow}>Transmission</div>
            <span className={ui.accent} />
            <h1 className={`${ui.h1} mb-6`}>Pass it on</h1>
            <p className="text-zinc-600 text-base leading-relaxed">
              Fort de plus de 1500 DJ sets d'expérience, j'ai compris qu'être DJ, c'est de la technique, de l'analyse,
              et de la psychologie. Après avoir accompagné plusieurs DJ qui vivent aujourd'hui de leur passion,
              j'ai décidé de transmettre mes connaissances et d'initier davantage de monde à cet univers.
            </p>
          </div>
        </div>

        {/* Bloc 1 — Sessions collectives */}
        <div className="border border-zinc-200 rounded-2xl overflow-hidden mb-6">
          <div className="px-6 pt-6 pb-5 border-b border-zinc-100">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--orange-ink)" }}>Sessions collectives</p>
            <h2 className="text-xl font-bold text-zinc-900 mb-1">Mix &amp; Meet</h2>
            <p className="text-sm font-normal text-zinc-400 mb-3">Sessions gratuites d'initiation au mix DJ</p>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Des sessions ouvertes aux débutants et intermédiaires sur le domaine technique, à partir de 14 ans, organisées dans des
              établissements de la région. Le but : toucher des platines, poser des questions, échanger avec
              d'autres passionnés.
            </p>
          </div>
          <div className="px-6 py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <p className="text-xs text-zinc-500">Région Bourgogne-Franche-Comté</p>
              <p className="text-xs text-zinc-400 mt-1">Dates annoncées sur <a href="https://www.instagram.com/etario_music/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 underline underline-offset-4 hover:text-orange-ink transition-colors">Instagram</a></p>
            </div>
            <span className="text-2xl font-bold self-start sm:self-center" style={{ color: "var(--orange-ink)" }}>Gratuit</span>
          </div>
        </div>

        {/* Bloc 2 — Cours particuliers */}
        <div className="border border-zinc-200 rounded-2xl overflow-hidden mb-14">
          <div className="px-6 pt-6 pb-5 border-b border-zinc-100">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--orange-ink)" }}>Cours particuliers</p>
            <h2 className="text-xl font-bold text-zinc-900 mb-3">Suivi personnalisé</h2>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Un accompagnement chez toi, à ton rythme. Technique, construction de set, sélection musicale —
              on travaille sur ce qui te bloque vraiment.
            </p>
          </div>
          <div className="px-6 py-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-zinc-900">40€ / heure</p>
              <p className="text-xs text-zinc-400 mt-0.5">Tarif dégressif à partir de 4h</p>
            </div>
          </div>
        </div>

        {/* Boutons de contact */}
        <div className="flex flex-col gap-4">
          <div className="border border-zinc-100 rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-zinc-600 leading-snug">
              Tu es un établissement et tu souhaites organiser une session chez toi ?
            </p>
            <Link
              href="/contact"
              className={`${ui.btn} ${ui.solidDark} shrink-0`}
            >
              Proposer mon établissement
            </Link>
          </div>
          <div className="border border-zinc-100 rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-zinc-600 leading-snug">
              Tu es intéressé par des cours particuliers à domicile ?
            </p>
            <Link
              href="/contact"
              className={`${ui.btn} ${ui.solidDark} shrink-0`}
            >
              Réserver un cours
            </Link>
          </div>
        </div>

      </div>
      <SiteFooter />
    </main>
  );
}
