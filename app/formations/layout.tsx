import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cours de mix · E-Tario",
  description: "Sessions gratuites en Bourgogne-Franche-Comté et cours particuliers à domicile. Apprenez le mix avec E-Tario, DJ avec plus de 1500 performances.",
  openGraph: {
    title: "Cours de mix · E-Tario",
    description: "Sessions gratuites en Bourgogne-Franche-Comté et cours particuliers à domicile. Apprenez le mix avec E-Tario, DJ avec plus de 1500 performances.",
    url: "https://www.iametario.com/formations",
    type: "website",
    images: [{ url: "https://www.iametario.com/Logo%20_V1_black.png", width: 1200, height: 630 }],
  },
};

export default function TeachingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
