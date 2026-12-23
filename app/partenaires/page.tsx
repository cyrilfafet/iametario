"use client";
import { useState } from "react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

const sections = [
  {
    label: "Le concept",
    body: "Je suis DJ résident depuis 2014, plus de 1500 sets en France et à l'international. Depuis quelques années, j'accompagne informellement des passionnés qui veulent apprendre à mixer — et j'ai décidé de structurer ça sous forme de sessions collectives gratuites, organisées dans des établissements locaux. L'idée : offrir un espace où des débutants et intermédiaires, à partir de 14 ans, peuvent toucher les platines, poser leurs questions, progresser. Sans pression, sans obligation d'achat, sans frais pour personne.",
  },
  {
    label: "Ce que ça vous apporte",
    body: "Du trafic en dehors de vos heures habituelles. Une clientèle nouvelle — passionnés de musique, à partir de 14 ans — qui viennent pour apprendre et peuvent consommer pendant et ensuite. Une association à un projet culturel local, sans aucun investissement de votre part. Pas de bruit excessif : mini enceintes de studio avec un son faible permettant largement de discuter.",
  },
  {
    label: "Ce que je vous demande",
    body: "Un espace capable d'accueillir une dizaine de personnes, une table stable pour poser le matériel, une prise de courant. Je fournis les flyers et le contenu visuel à l'avance et vous demande de les relayer via vos propres réseaux et affichages. La communication est partagée : vous touchez votre clientèle existante, je touche la mienne. Je me charge du matériel, de l'animation et de la production des visuels. Vous n'avez rien à préparer ni à gérer le jour J.",
  },
  {
    label: "Le déroulement",
    body: "La session dure entre 1h30 et 2h. Les participants arrivent librement, sans inscription. Je démarre par une courte présentation, puis j'alterne entre démonstrations commentées et passages aux platines pour les volontaires. Je suggère d'organiser la session en dehors de vos heures d'affluence — avant l'ouverture, entre deux services, ou sur un créneau calme en semaine. C'est plus confortable pour tout le monde et ça évite toute interférence avec votre clientèle habituelle. Le créneau reste à votre convenance.",
  },
];

export default function Partenaires() {

  return (
    <main className="min-h-screen bg-paper text-ink flex flex-col">
      <SiteHeader />

      <div className="flex-1 px-6 py-16 max-w-2xl mx-auto w-full">

        {/* En-tête */}
        <div className="mb-14">
          <p className="text-xs uppercase tracking-widest text-zinc-400 mb-5">Sessions collectives</p>
          <h1 className="text-3xl font-bold text-zinc-900 leading-snug mb-0">
            Organiser une session<br />chez vous
          </h1>
        </div>

        {/* Sections */}
        <div className="flex flex-col gap-10">
          {sections.map((s) => (
            <div key={s.label} className="border-t border-zinc-100 pt-8">
              <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "#B8936A" }}>
                {s.label}
              </p>
              <p className="text-zinc-600 text-base leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-14 border border-zinc-100 rounded-2xl px-6 py-7 flex flex-col gap-5">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#B8936A" }}>Contact</p>
          <div className="flex flex-col gap-3">
            <a
              href="https://www.instagram.com/etario_music/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-zinc-700 hover:text-zinc-900 transition-colors"
            >
              <span className="text-zinc-400 w-20 text-xs uppercase tracking-widest">Instagram</span>
              @etario_music
            </a>
            <a
              href="tel:+33641147758"
              className="flex items-center gap-3 text-sm text-zinc-700 hover:text-zinc-900 transition-colors"
            >
              <span className="text-zinc-400 w-20 text-xs uppercase tracking-widest">Téléphone</span>
              +33 6 41 14 77 58
            </a>
            <a
              href="mailto:contact@iametario.com"
              className="flex items-center gap-3 text-sm text-zinc-700 hover:text-zinc-900 transition-colors"
            >
              <span className="text-zinc-400 w-20 text-xs uppercase tracking-widest">Mail</span>
              contact@iametario.com
            </a>
          </div>
        </div>

      </div>
      <SiteFooter />
    </main>
  );
}
