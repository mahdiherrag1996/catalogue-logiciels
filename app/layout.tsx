import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "../context/LanguageContext";
import { WhatsAppFloatingBar } from "../components/WhatsAppFloatingBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://logiciels-ma.com"),
  title: {
    default: "DEVSTUDIO — Logiciels Métiers & Sur-Mesure au Maroc",
    template: "%s | DEVSTUDIO Maroc",
  },
  description:
    "Logiciels de gestion professionnels au Maroc : OpticPro Maroc, LocationAuto, VisaPro Maroc, ParaPro Maroc et création de logiciels sur-mesure.",
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://logiciels-ma.com",
    siteName: "DEVSTUDIO — Logiciels Maroc",
    title: "DEVSTUDIO — Logiciels Métiers & Sur-Mesure au Maroc",
    description:
      "Automatisez votre activité au Maroc avec des logiciels rapides, fiables et adaptés au terrain (Optique, Location Auto, Agences de Visa, Parapharmacie & Sur-mesure).",
    images: [
      {
        url: "/screenshots/opticpro-1.png",
        width: 1200,
        height: 630,
        alt: "DEVSTUDIO — Suite logicielle professionnelle au Maroc",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DEVSTUDIO — Logiciels Métiers & Sur-Mesure au Maroc",
    description:
      "Logiciels de gestion professionnels au Maroc et développement sur-mesure.",
    images: ["/screenshots/opticpro-1.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col pb-20 md:pb-0">
        <LanguageProvider>
          {children}
          <WhatsAppFloatingBar />
        </LanguageProvider>
      </body>
    </html>
  );
}