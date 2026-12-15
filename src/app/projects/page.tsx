import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Work } from "@/components/sections/Work";

export const metadata: Metadata = {
  title: "Projetos — Tuiza Studio",
  description:
    "Projetos selecionados de Luiza Marlene Oliveira Dias: apps mobile para fintech e govtech, sistemas web full stack, acessibilidade digital e features com IA.",
  keywords: [
    "projetos React Native",
    "portfólio mobile",
    "app fintech",
    "app govtech",
    "dashboard IA",
    "acessibilidade digital",
    "projetos software",
    "Tuiza Studio projetos",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://tuiza.dev/projects",
    title: "Projetos Selecionados — Tuiza Studio",
    description:
      "Apps mobile, sistemas web e produtos com IA — do concept ao deploy, em produção com usuários reais.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Projetos — Tuiza Studio",
      },
    ],
  },
  alternates: {
    canonical: "https://tuiza.dev/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Work />
      </main>
      <Footer />
    </>
  );
}
