"use client";
import { useState } from "react";
import Footer from "@/components/Footer";

export default function Formations() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <nav className="flex items-center justify-between px-8 py-6 sticky top-0 z-50 bg-zinc-50/80 backdrop-blur-md border-b border-zinc-100/60">
        <a href="/"><img src="/Logo _V1_black.png" alt="E-Tario" className="h-4 md:h-6" /></a>
        <div className="hidden md:flex gap-8 text-sm text-zinc-500">
          <a href="/" className="hover:text-blue-500 transition-colors">ACCUEIL</a>
          <a href="/services" className="hover:text-indigo-400 transition-colors">SERVICES</a>
          <a href="/formations" className="font-medium" style={{ color: "#a78bfa" }}>FORMATIONS</a>
          <a href="/shop" className="hover:text-zinc-900 transition-colors">SHOP</a>
          <a href="/contact" className="hover:text-zinc-600 transition-colors">CONTACT</a>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5">
          <span className={`w-6 h-px bg-zinc-900 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-px bg-zinc-900 transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-px bg-zinc-900 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-6 py-8 border-b border-zinc-100 text-sm text-zinc-500">
          <a href="/" onClick={() => setMenuOpen(false)} className="hover:text-blue-500 transition-colors">ACCUEIL</a>
          <a href="/services" onClick={() => setMenuOpen(false)} className="hover:text-indigo-400 transition-colors">SERVICES</a>
          <a href="/formations" onClick={() => setMenuOpen(false)} className="font-medium" style={{ color: "#a78bfa" }}>FORMATIONS</a>
          <a href="/shop" onClick={() => setMenuOpen(false)} className="hover:text-zinc-900 transition-colors">SHOP</a>
          <a href="/contact" onClick={() => setMenuOpen(false)} className="hover:text-zinc-600 transition-colors">CONTACT</a>
        </div>
      )}

      <div className="flex-1 px-6 py-16 max-w-2xl mx-auto w-full">

        {/* En-tête */}
        <div className="mb-14 flex flex-col md:flex-row md:items-center gap-8">
          <div className="flex-shrink-0 md:w-56">
            <img
              src="/formations-portrait.jpg"
              alt="E-Tario"
              className="w-full md:w-56 rounded-2xl object-cover object-top"
              style={{ aspectRatio: "3/4", maxHeight: 280 }}
            />
          </div>
          <div className="flex-1">
            <p className="text-xs uppercase tracking-widest text-zinc-400 mb-5">Cours de mix</p>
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
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "#B8936A" }}>Sessions collectives</p>
            <h2 className="text-xl font-bold text-zinc-900 mb-3">Sessions gratuites</h2>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Des sessions ouvertes aux débutants et intermédiaires, à partir de 14 ans, organisées dans des
              établissements de la région. Le but : toucher des platines, poser des questions, échanger avec
              d'autres passionnés.
            </p>
          </div>
          <div className="px-6 py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap gap-2">
                {["Besançon", "Dole", "Dijon"].map(ville => (
                  <span key={ville} className="text-xs font-medium text-zinc-600 border border-zinc-200 rounded-full px-3 py-1">{ville}</span>
                ))}
              </div>
              <p className="text-xs text-zinc-400 mt-2">Dates annoncées sur <a href="https://instagram.com/iametario" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-zinc-700 transition-colors">Instagram</a></p>
            </div>
            <span className="text-2xl font-bold self-start sm:self-center" style={{ color: "#B8936A" }}>Gratuit</span>
          </div>
        </div>

        {/* Bloc 2 — Cours particuliers */}
        <div className="border border-zinc-200 rounded-2xl overflow-hidden mb-14">
          <div className="px-6 pt-6 pb-5 border-b border-zinc-100">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "#B8936A" }}>Cours particuliers</p>
            <h2 className="text-xl font-bold text-zinc-900 mb-3">Suivi personnalisé</h2>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Un accompagnement chez toi, à ton rythme. Technique, construction de set, sélection musicale —
              on travaille sur ce qui te bloque vraiment.
            </p>
          </div>
          <div className="px-6 py-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-zinc-900">50€ / heure</p>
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
            <a
              href="/contact"
              className="flex-shrink-0 text-center bg-zinc-900 text-white px-5 py-3 rounded-xl text-xs font-semibold tracking-widest uppercase hover:bg-zinc-700 transition-colors"
            >
              Proposer mon établissement
            </a>
          </div>
          <div className="border border-zinc-100 rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-zinc-600 leading-snug">
              Tu es intéressé par des cours particuliers à domicile ?
            </p>
            <a
              href="/contact"
              className="flex-shrink-0 text-center bg-zinc-900 text-white px-5 py-3 rounded-xl text-xs font-semibold tracking-widest uppercase hover:bg-zinc-700 transition-colors"
            >
              Réserver un cours
            </a>
          </div>
        </div>

      </div>
      <Footer />
    </main>
  );
}
