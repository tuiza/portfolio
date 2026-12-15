import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { JsonLd } from "@/components/seo/JsonLd";
import { LangProvider } from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tuiza.dev"),
  title: {
    default: "Tuiza Studio — Mobile, Web & IA · Luiza Marlene",
    template: "%s | Tuiza Studio",
  },
  description:
    "Tuiza Studio é um estúdio independente de desenvolvimento de software liderado por Luiza Marlene Oliveira Dias. Apps mobile (React Native & Android), produtos web e soluções com IA.",
  keywords: [
    "Tuiza Studio",
    "Luiza Marlene",
    "Luiza Marlene Oliveira Dias",
    "React Native developer Brazil",
    "desenvolvedora mobile Belém",
    "React Native freelancer",
    "software engineer freelance",
    "mobile developer Brazil",
    "AI products",
    "tuiza.dev",
  ],
  authors: [{ name: "Luiza Marlene Oliveira Dias", url: "https://tuiza.dev/luiza" }],
  creator: "Luiza Marlene Oliveira Dias",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://tuiza.dev",
    title: "Tuiza Studio — Mobile, Web & IA · Luiza Marlene",
    description:
      "Estúdio independente de software. Apps mobile, produtos web e soluções com IA.",
    siteName: "Tuiza Studio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tuiza Studio — Luiza Marlene Oliveira Dias",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuiza Studio · Luiza Marlene",
    description: "Mobile, Web & AI-powered digital products.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://tuiza.dev",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="min-h-screen">
        <JsonLd />
        <LangProvider>
          {children}
        </LangProvider>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(13, 13, 26, 0.95)",
              border: "1px solid rgba(139, 92, 246, 0.25)",
              color: "#f1f5f9",
            },
          }}
        />
      </body>
    </html>
  );
}
