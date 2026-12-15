import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contato & Orçamento — Tuiza Studio",
  description:
    "Entre em contato com a Tuiza Studio para orçamento de projetos mobile, web ou IA. Ou fale com Luiza Marlene sobre oportunidades profissionais.",
  keywords: [
    "contratar desenvolvedor mobile",
    "orçamento React Native",
    "orçamento app",
    "contato Tuiza Studio",
    "Luiza Marlene contato",
    "freelance React Native",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://tuiza.dev/contact",
    title: "Contato & Orçamento — Tuiza Studio",
    description:
      "Tem um projeto mobile, precisa de code review ou quer conversar sobre acessibilidade? Me manda uma mensagem.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contato — Tuiza Studio",
      },
    ],
  },
  alternates: {
    canonical: "https://tuiza.dev/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Contact />
      </main>
      <Footer />
    </>
  );
}
