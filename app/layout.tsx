import { Geist_Mono, Jost } from "next/font/google";
import { I18nProvider } from "@/lib/i18n";
import Script from "next/script";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "E-TARIO — DJ & Producer · House, Electro, French Touch",
  description: "French DJ & producer. House, Electro and French Touch, with an open-format repertoire. 1,500+ shows since 2014. Sunset to late nights. Based in France, available in France, Switzerland and worldwide.",
  openGraph: {
    title: "E-TARIO — DJ & Producer",
    description: "French DJ & producer. House, Electro and French Touch. Sunset to late nights. Based in France, available in France, Switzerland and worldwide.",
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
      className={`${geistMono.variable} ${jost.variable} h-full antialiased [overflow-x:clip]`}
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
