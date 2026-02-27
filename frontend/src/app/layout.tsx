import React from "react";
import ErrorBoundary from "../components/ErrorBoundary";
import GlobalError from "../components/GlobalError";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import "../styles/rainbow.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://seusite.com"), // ← ADICIONE ISSO AQUI
  // Substitua "https://seusite.com" pelo domínio real quando deployar
  // Durante dev, pode deixar como new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")

  title: {
    default: "Sua Plataforma SaaS",
    template: "%s | Sua Plataforma SaaS",
  },
  description: "Gerencie seu workspace com eficiência e segurança.",
  keywords: ["saas", "workspace", "gestão", "plataforma", "segurança"],
  authors: [{ name: "Richard", url: "https://x.com/ItsouRicha42921" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Sua Plataforma SaaS",
    description: "Gerencie seu workspace com eficiência e segurança.",
    url: "/",
    siteName: "Sua Plataforma SaaS",
    images: ["/og-image.jpg"], // ou ["/images/og.png"]
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sua Plataforma SaaS",
    description: "Gerencie seu workspace com eficiência e segurança.",
    images: ["/og-image.jpg"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`
          ${inter.className}
          min-h-screen
          antialiased
          bg-gradient-to-br from-[#0b1425] via-[#0f172a] to-[#1a2540]
          text-gray-100
          overflow-x-hidden
        `}
      >
        {/* Glow radial fixo no fundo */}
        <div className="fixed inset-0 pointer-events-none z-[-1]">
          <div className="absolute top-[-50%] left-[-40%] w-[140%] h-[140%] bg-gradient-radial from-amber-500/15 via-transparent to-transparent blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-[-50%] right-[-40%] w-[140%] h-[140%] bg-gradient-radial from-amber-500/12 via-transparent to-transparent blur-3xl animate-pulse-slow delay-2000" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        </div>

        <main className="relative min-h-screen flex flex-col">
          <React.Suspense fallback={null}>
            <ErrorBoundary>
              {children}
            </ErrorBoundary>
          </React.Suspense>
        </main>
      </body>
    </html>
  );
}

// ...existing code...
// ErrorBoundary movido para Client Component