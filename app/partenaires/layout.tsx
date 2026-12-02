import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partenaires · E-Tario",
  robots: { index: false, follow: false },
};

export default function PartenairesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
