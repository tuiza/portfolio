import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { HashScroll } from "@/components/ui/HashScroll";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { ContextBridge } from "@/components/ui/ContextBridge";
import { Work } from "@/components/sections/Work";

export const metadata: Metadata = {
  title: "Luiza Marlene Oliveira Dias — Portfólio & Currículo",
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
  ],
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: "https://tuiza.dev/luiza",
    title: "Luiza Marlene Oliveira Dias — Software Engineer",
    description:
      "Portfólio pessoal e currículo. Mais de 5 anos em mobile, web e IA — Nomad, MB Labs, Gasola e pesquisa de acessibilidade.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Luiza Marlene Oliveira Dias — Software Engineer",
      },
    ],
  },
  alternates: {
    canonical: "https://tuiza.dev/luiza",
  },
};

export default function LuizaPage() {
  return (
    <>
      <Navbar />
      <main>
        <HashScroll />
        <Hero variant="personal" />
        <Work />
        <Experience />
        <Contact />
        <ContextBridge variant="to-studio" />
      </main>
      <Footer />
    </>
  );
}
