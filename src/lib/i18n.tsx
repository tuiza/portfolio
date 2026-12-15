"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type Lang = "pt" | "en";

// ─── Translations ─────────────────────────────────────────────────────────────

export const t = {
  pt: {
    // Navbar
    nav: {
      projects: "Projetos",
      contact: "Contato",
      startProject: "Iniciar projeto",
      curriculumMenu: "/luiza — Currículo",
    },

    // Hero
    hero: {
      badge_personal: "✦ Portfólio",
      badge_studio: "✦ Tuiza Studio",
      available: "Aceitando projetos",
      studio_subtitle: "Estúdio independente de software",
      personal_subtitle: "Founder & Software Engineer",
      studio_cta_primary: "Iniciar um projeto",
      studio_cta_secondary: "Ver trabalhos",
      personal_cta_primary: "Entrar em contato",
      personal_cta_secondary: "Ver projetos",
      founder_link: "Fundadora da",
    },

    // Services
    services: {
      label: "Serviços",
      title: "O que posso",
      highlight: "fazer por você",
      description: "Se você tem um projeto mobile, um problema técnico ou um prazo curto — me conta.",
      cta: "Falar sobre um projeto →",
    },

    // Work
    work: {
      label: "Trabalhos",
      title: "Alguns dos projetos",
      highlight: "que construí",
      description: "Apps mobile, sistemas web e produtos com IA — do concept ao deploy, em produção com usuários reais.",
    },

    // Experience
    experience: {
      label: "Experiência",
      title: "Trajetória",
      highlight: "profissional",
      description: "Mais de 5 anos construindo produtos digitais em fintechs, govtech e startups.",
      education: "Formação",
      awards: "Prêmios",
      languages: "Idiomas",
    },

    // Projects (case studies)
    projects: {
      label: "Projetos & Casos",
      title: "O que eu já",
      highlight: "resolvi",
      description: "Cada empresa foi um problema diferente. Aqui o contexto real, o desafio técnico e o que foi feito.",
      challenge: "O problema",
      solution: "A solução",
      result: "O resultado",
      caseStudy: "Estudo de caso",
      current: "Atual",
      prev: "Anterior",
      next: "Próximo",
    },

    // Contact
    contact: {
      label: "Contato",
      title: "Vamos trabalhar",
      highlight: "juntas?",
      description: "Tem um projeto mobile, precisa de code review ou quer conversar sobre acessibilidade? Me manda uma mensagem.",
      channels: "Canais de contato",
      location: "Localização",
      availability: "Disponibilidade",
      availabilityValue: "Projetos freelance · Remoto",
      accepting: "Aceitando projetos",
      replyTime: "Respondo em até 24h",
      name: "Nome *",
      namePlaceholder: "Seu nome",
      email: "E-mail *",
      emailPlaceholder: "seu@email.com",
      subject: "Assunto *",
      subjectPlaceholder: "Sobre o que você quer conversar?",
      budget: "Orçamento estimado",
      budgetPlaceholder: "Selecione uma faixa (opcional)",
      message: "Mensagem *",
      messagePlaceholder: "Conte sobre o seu projeto, desafio ou ideia...",
      send: "Enviar mensagem",
      sending: "Preparando...",
      successTitle: "Mensagem preparada!",
      successDesc: "Seu cliente de email foi aberto com a mensagem preenchida. É só enviar!",
      mailtoNote: "Ao enviar, seu cliente de email será aberto com a mensagem preenchida.",
      toastSuccess: "Redirecionando para o seu cliente de email!",
      toastDesc: "Sua mensagem está pronta para ser enviada.",
      budgetOptions: [
        "Não definido",
        "Até R$ 2.000",
        "R$ 2.000 – R$ 5.000",
        "R$ 5.000 – R$ 10.000",
        "Acima de R$ 10.000",
        "Projeto de longo prazo",
      ],
    },

    // Context Bridge
    bridge: {
      toStudio_context: "Esta é a página pessoal de Luiza.",
      toStudio_cta: "Precisa contratar o estúdio? Veja a Tuiza Studio",
      toStudio_url: "tuiza.dev/studio",
      toPersonal_context: "Luiza é a fundadora do estúdio.",
      toPersonal_cta: "Quer conhecer o trabalho profissional? Veja o currículo de Luiza Marlene",
      toPersonal_url: "tuiza.dev/luiza",
    },

    // Footer
    footer: {
      nav_title: "Navegação",
      contact_title: "Contato",
      links: {
        studio: "Estúdio",
        projects: "Projetos",
        curriculum: "Currículo",
        contact: "Contato",
      },
      rights: "Todos os direitos reservados.",
    },

    // Validation
    validation: {
      nameMin: "Nome deve ter pelo menos 2 caracteres",
      emailInvalid: "E-mail inválido",
      subjectMin: "Assunto deve ter pelo menos 5 caracteres",
      messageMin: "Mensagem deve ter pelo menos 20 caracteres",
    },
  },

  en: {
    // Navbar
    nav: {
      projects: "Projects",
      contact: "Contact",
      startProject: "Start a project",
      curriculumMenu: "/luiza — Resume",
    },

    // Hero
    hero: {
      badge_personal: "✦ Portfolio",
      badge_studio: "✦ Tuiza Studio",
      available: "Available for projects",
      studio_subtitle: "Independent software studio",
      personal_subtitle: "Founder & Software Engineer",
      studio_cta_primary: "Start a project",
      studio_cta_secondary: "View work",
      personal_cta_primary: "Get in touch",
      personal_cta_secondary: "View projects",
      founder_link: "Founder of",
    },

    // Services
    services: {
      label: "Services",
      title: "What I can",
      highlight: "do for you",
      description: "If you have a mobile project, a technical problem, or a tight deadline — let's talk.",
      cta: "Talk about a project →",
    },

    // Work
    work: {
      label: "Work",
      title: "Some of the projects",
      highlight: "I've built",
      description: "Mobile apps, web systems and AI products — from concept to deploy, in production with real users.",
    },

    // Experience
    experience: {
      label: "Experience",
      title: "Professional",
      highlight: "background",
      description: "5+ years building digital products at fintechs, govtech and startups.",
      education: "Education",
      awards: "Awards",
      languages: "Languages",
    },

    // Projects (case studies)
    projects: {
      label: "Projects & Cases",
      title: "What I've",
      highlight: "solved",
      description: "Each company was a different problem. Here's the real context, the technical challenge, and what was done.",
      challenge: "The problem",
      solution: "The solution",
      result: "The result",
      caseStudy: "Case study",
      current: "Current",
      prev: "Previous",
      next: "Next",
    },

    // Contact
    contact: {
      label: "Contact",
      title: "Let's work",
      highlight: "together",
      description: "Have a mobile project, need a code review, or want to talk accessibility? Send me a message.",
      channels: "Contact channels",
      location: "Location",
      availability: "Availability",
      availabilityValue: "Freelance projects · Remote",
      accepting: "Accepting projects",
      replyTime: "I reply within 24h",
      name: "Name *",
      namePlaceholder: "Your name",
      email: "Email *",
      emailPlaceholder: "your@email.com",
      subject: "Subject *",
      subjectPlaceholder: "What would you like to talk about?",
      budget: "Estimated budget",
      budgetPlaceholder: "Select a range (optional)",
      message: "Message *",
      messagePlaceholder: "Tell me about your project, challenge, or idea...",
      send: "Send message",
      sending: "Preparing...",
      successTitle: "Message ready!",
      successDesc: "Your email client was opened with the message filled in. Just hit send!",
      mailtoNote: "On submit, your email client will open with the message pre-filled.",
      toastSuccess: "Redirecting to your email client!",
      toastDesc: "Your message is ready to be sent.",
      budgetOptions: [
        "Not defined",
        "Up to R$ 2,000",
        "R$ 2,000 – R$ 5,000",
        "R$ 5,000 – R$ 10,000",
        "Above R$ 10,000",
        "Long-term project",
      ],
    },

    // Context Bridge
    bridge: {
      toStudio_context: "This is Luiza's personal page.",
      toStudio_cta: "Looking to hire the studio? See Tuiza Studio",
      toStudio_url: "tuiza.dev/studio",
      toPersonal_context: "Luiza is the studio's founder.",
      toPersonal_cta: "Want to see the professional background? View Luiza Marlene's resume",
      toPersonal_url: "tuiza.dev/luiza",
    },

    // Footer
    footer: {
      nav_title: "Navigation",
      contact_title: "Contact",
      links: {
        studio: "Studio",
        projects: "Projects",
        curriculum: "Resume",
        contact: "Contact",
      },
      rights: "All rights reserved.",
    },

    // Validation
    validation: {
      nameMin: "Name must be at least 2 characters",
      emailInvalid: "Invalid email",
      subjectMin: "Subject must be at least 5 characters",
      messageMin: "Message must be at least 20 characters",
    },
  },
} as const;

export type Translations = typeof t.pt;

// ─── Context ──────────────────────────────────────────────────────────────────

type LangContextType = {
  lang: Lang;
  tr: Translations;
  toggle: () => void;
};

const LangContext = createContext<LangContextType>({
  lang: "pt",
  tr: t.pt,
  toggle: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");
  const toggle = useCallback(() => setLang((l) => (l === "pt" ? "en" : "pt")), []);
  return (
    <LangContext.Provider value={{ lang, tr: t[lang], toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
