import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne, Cormorant_Garamond, Jost } from "next/font/google";
import { I18nProvider } from "@/lib/i18n";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "E-TARIO — DJ & Producer · House, Electro, French Touch",
  description: "French DJ & producer. House, Electro and French Touch, with an open-format repertoire. 1,500+ shows since 2014. Sunset to late nights. Based in France, available worldwide.",
  openGraph: {
    title: "E-TARIO — DJ & Producer",
    description: "French DJ & producer. House, Electro and French Touch. Sunset to late nights. Based in France, available worldwide.",
    url: "https://www.iametario.com",
    images: [
      {
        url: "/epk/sunset-portrait.jpg",
        width: 813,
        height: 812,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} ${cormorant.variable} ${jost.variable} h-full antialiased [overflow-x:clip]`}
    >
      <body className="min-h-full flex flex-col">
        <I18nProvider>{children}</I18nProvider>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-CRY48CC6X0"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CRY48CC6X0');
          `}
        </Script>
      </body>
    </html>
  );
}
