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
    default: "Luiza Marlene Oliveira Dias — Portfólio & Currículo",
    template: "%s | Luiza Marlene",
  },
  description:
    "Luiza Marlene Oliveira Dias, Software Engineer especializada em React Native, Android e Web. Experiência na Nomad, MB Labs, Gasola e UFPA. Baseada em Belém, Pará.",
  keywords: [
    "Luiza Marlene Oliveira Dias",
    "Luiza Marlene desenvolvedora",
    "React Native developer",
    "desenvolvedora mobile Belém",
    "Android developer",
    "software engineer portfólio",
    "currículo desenvolvedora",
    "Nomad fintech developer",
    "MB Labs developer",
    "tuiza.dev",
  ],
  authors: [{ name: "Luiza Marlene Oliveira Dias", url: "https://tuiza.dev" }],
  creator: "Luiza Marlene Oliveira Dias",
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: "https://tuiza.dev",
    title: "Luiza Marlene Oliveira Dias — Software Engineer",
    description:
      "Portfólio pessoal e currículo. Mais de 5 anos em mobile, web e IA — Nomad, MB Labs, Gasola e pesquisa de acessibilidade.",
    siteName: "Luiza Marlene",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Luiza Marlene Oliveira Dias — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luiza Marlene Oliveira Dias",
    description: "Software Engineer — React Native, Android & Web.",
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
    canonical: "https://tuiza.dev/luiza",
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
