import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";
import { Contact } from "@/components/sections/Contact";
import { ContextBridge } from "@/components/ui/ContextBridge";
import { HashScroll } from "@/components/ui/HashScroll";

export const metadata: Metadata = {
  title: "Tuiza Studio — Desenvolvimento Mobile, Web & IA",
  description:
    "Tuiza Studio é um estúdio independente liderado por Luiza Marlene Oliveira Dias. Apps mobile com React Native, produtos web e soluções com IA — do conceito ao deploy.",
  keywords: [
    "Tuiza Studio",
    "estúdio desenvolvimento software",
    "React Native freelancer",
    "desenvolvimento mobile",
    "apps iOS Android",
    "produto web",
    "AI-powered features",
    "desenvolvimento software Belém",
    "contratar desenvolvedora mobile",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://tuiza.dev/studio",
    title: "Tuiza Studio — Mobile, Web & IA",
    description:
      "Estúdio independente de desenvolvimento de software. Apps mobile, produtos web e features com IA.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tuiza Studio",
      },
    ],
  },
  alternates: {
    canonical: "https://tuiza.dev/studio",
  },
};

export default function StudioPage() {
  return (
    <>
      <Navbar />
      <main>
        <HashScroll />
        <Hero variant="studio" />
        <Services />
        <Work />
        <Contact />
        <ContextBridge variant="to-personal" />
      </main>
      <Footer />
    </>
  );
}
