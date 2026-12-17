"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { works as worksBase, experiences as experiencesBase, type WorkItem } from "@/lib/data";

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
      personal_subtitle: "Senior Mobile Engineer | React Native, Native Android & AI",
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
      title: "Entre em",
      highlight: "contato",
      description: "Aberta a oportunidades como Senior Mobile Engineer — React Native, Android nativo ou full stack. Me manda uma mensagem.",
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
      personal_subtitle: "Senior Mobile Engineer | React Native, Native Android & AI",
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
      title: "Get in",
      highlight: "touch",
      description: "Open to Senior Mobile Engineer roles — React Native, native Android or full stack. Send me a message.",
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

// ─── Data translations (works + experiences) ─────────────────────────────────

export const dataT = {
  pt: {
    works: {
      fintech:        { title: "App de Finanças — Investimentos Internacionais", category: "Mobile · Fintech", description: "App mobile de investimentos no mercado internacional. Desenvolvi tanto para Android quanto para iOS com React Native, além de widgets nativos de tela inicial para Android — mostrando saldo e cotações em tempo real, com controle de privacidade por estado do dispositivo (bloqueado vs desbloqueado).", tags: ["React Native", "Android", "iOS", "Widgets Android", "Fintech"] },
      govtech:        { title: "App de Fiscalização de Campo", category: "Mobile · GovTech", description: "App mobile para operações de fiscalização em campo, funcionando mesmo sem internet. Implementei arquitetura Offline First com fila local de operações e integração nativa com dispositivos físicos de fiscalização via Bluetooth.", tags: ["React Native", "Offline First", "Integração Nativa", "Android"] },
      logistics:      { title: "Sistema de Rastreamento de Frota", category: "Full Stack · Logística", description: "Sistema completo do zero — app mobile para motoristas com GPS e Offline First, API backend em Node.js com sincronização em batch e dashboard web em React para gestão da frota em tempo real.", tags: ["React Native", "React", "Node.js", "Dashboard", "GPS"] },
      accessibility:  { title: "App de Acessibilidade para Gráficos", category: "Mobile · Pesquisa", description: "App que torna gráficos de dados acessíveis para pessoas com deficiência visual, convertendo visualizações em narração auditiva estruturada e feedback háptico. Premiado com 1º lugar no Encontro Nacional de Mulheres na Ciência.", tags: ["React Native", "WCAG", "Háptico", "Leitor de tela"] },
      "ai-dashboard": { title: "Dashboard Web com Agente IA", category: "Web · AI", description: "Interface web de análise de dados com agente de IA integrado — gera insights automáticos, responde perguntas sobre os dados e sugere ações com base no histórico.", tags: ["React", "Node.js", "LLM", "TypeScript"] },
      "rn-migration": { title: "Migração para Nova Arquitetura React Native", category: "Mobile · Engenharia", description: "Migração de app legado para a nova arquitetura do React Native (Fabric + TurboModules) sem downtime — com mapeamento completo de dependências, branch paralela e rollout gradual. Resultado: 60% menos tempo de boot.", tags: ["React Native", "Fabric", "TurboModules", "iOS", "Android"] },
    },
    workTabs: {
      fintech: "Finanças",
      govtech: "Fiscalização",
      logistics: "Logística",
      accessibility: "Acessibilidade",
      "ai-dashboard": "Dashboard IA",
      "rn-migration": "RN Migration",
    },
    experiences: {
      nomad: {
        sector: "Fintech · Investimentos",
        description: "Nomad é uma fintech que permite brasileiros abrirem conta nos EUA e investirem no mercado americano. Trabalho diretamente no app — o produto principal da empresa.",
        caseStudy: { challenge: "Como criar widgets de tela inicial que mostram saldo e cotações em tempo real sem drenar bateria e sem expor dados sensíveis quando o celular está bloqueado?", solution: "Implementei widgets Android com arquitetura que separa o nível de detalhe por estado do dispositivo (bloqueado vs desbloqueado), usando WorkManager para atualização eficiente em background.", result: "Widget em produção com dados de portfólio e câmbio, respeitando privacidade e performance." },
        highlights: ["Widgets Android para portfólio e câmbio na tela inicial", "Desenvolvimento para Android e iOS com React Native", "Produtos de investimento internacional com regras de negócio complexas", "Iniciativas de acessibilidade digital", "Atualização e manutenção do ecossistema React Native/Android"],
      },
      aurea: {
        sector: "GovTech · Trânsito",
        description: "Apps para agentes de trânsito do DETRAN, usados em campo em operações reais de fiscalização.",
        caseStudy: { challenge: "Agentes precisavam emitir multas em locais sem internet — mas os dados precisavam chegar ao servidor sem perda e sem duplicidade.", solution: "Offline First com fila local de operações, sincronização inteligente ao reconectar e integração nativa com dispositivos de fiscalização via Bluetooth/USB.", result: "App operacional em campo com zero perda de dados e integração com hardware de fiscalização." },
        highlights: ["Arquitetura Offline First com fila local de operações", "Integração nativa com dispositivos físicos de fiscalização via Bluetooth", "Sincronização automática ao reconectar sem perda de dados"],
      },
      mblabs: {
        sector: "Produto · Mobile",
        description: "Desenvolvimento e sustentação de apps. Destaque para a migração de arquitetura React Native que ninguém queria tocar.",
        caseStudy: { challenge: "App legado travado numa versão antiga do React Native, com dependências quebradas e código nativo desatualizado.", solution: "Mapeei todas as dependências críticas, criei branch de migração paralela e fiz a atualização em fases com rollout gradual.", result: "Migração concluída sem downtime, rodando na arquitetura nova com 60% menos tempo de boot." },
        highlights: ["Migração para nova arquitetura React Native (Fabric/TurboModules)", "Integração com recursos nativos de Android e iOS", "Sustentação e resolução de incidentes em produção"],
      },
      gasola: {
        sector: "Logística · Transporte",
        description: "Sistema completo para rastreamento de frota — do app do motorista ao dashboard do gestor.",
        caseStudy: { challenge: "Motoristas dirigem por horas em rodovias com sinal intermitente. O sistema precisava saber onde cada caminhão estava mesmo sem internet.", solution: "App mobile com GPS nativo e fila local de posições, Node.js com API de sincronização em batch, e dashboard React em tempo real.", result: "Rastreamento funcionando em rotas com cobertura parcial, com histórico completo." },
        highlights: ["App mobile com GPS nativo e fila local de posições", "API backend em Node.js com sincronização em batch", "Dashboard React em tempo real para gestão da frota"],
      },
      labvis: {
        sector: "Pesquisa · Acessibilidade",
        description: "App React Native para tornar gráficos de dados acessíveis para pessoas com deficiência visual.",
        caseStudy: { challenge: "Gráficos são completamente inacessíveis para quem usa leitor de tela — são só imagens. Como transmitir informação visual em formato auditivo?", solution: "App que converte gráficos em descrições textuais estruturadas e feedback háptico, permitindo ao usuário 'ouvir' os dados.", result: "Protótipo premiado com 1º lugar no Encontro Nacional de Mulheres na Ciência." },
        highlights: ["App que converte gráficos em narração auditiva estruturada", "Feedback háptico para navegação por dados", "Integração com leitores de tela nativos de Android e iOS"],
      },
    },
    awards: [
      { title: "2º Lugar — Hackaton Serpro 2020", description: "Competição nacional de tecnologia", emoji: "🥈" },
      { title: "1º Lugar — 3º Encontro Nacional de Mulheres na Ciência", description: "Pelo app de acessibilidade para gráficos de dados", emoji: "🥇" },
    ],
    languages: [
      { name: "Português", level: "Nativo", flag: "🇧🇷" },
      { name: "Inglês", level: "Profissional Pleno", flag: "🇺🇸" },
      { name: "Espanhol", level: "Profissional Pleno", flag: "🇪🇸" },
    ],
    education: [
      { institution: "Faculdade VINCIT", degree: "Especialização", field: "Arquitetura de Software", period: "Nov 2024 – Jan 2025" },
      { institution: "CENES Pós-Graduação", degree: "Pós-Graduação", field: "Engenharia de Software", period: "Jun 2023 – Jul 2024" },
      { institution: "Universidade Federal do Pará", degree: "Bacharelado", field: "Engenharia Biomédica", period: "2016 – 2023" },
    ],
  },
  en: {
    works: {
      fintech:        { title: "Finance App — International Investments", category: "Mobile · Fintech", description: "Mobile investment app for the international market. I developed for both Android and iOS with React Native, plus native Android home screen widgets — showing real-time balance and exchange rates, with privacy control based on device state (locked vs unlocked).", tags: ["React Native", "Android", "iOS", "Android Widgets", "Fintech"] },
      govtech:        { title: "Field Inspection App", category: "Mobile · GovTech", description: "Mobile app for traffic inspection operations in the field, working even without internet. I implemented an Offline First architecture with a local operation queue and native integration with physical inspection devices via Bluetooth.", tags: ["React Native", "Offline First", "Native Integration", "Android"] },
      logistics:      { title: "Fleet Tracking System", category: "Full Stack · Logistics", description: "Complete system built from scratch — mobile app for drivers with GPS and Offline First, Node.js backend API with batch sync, and React web dashboard for real-time fleet management.", tags: ["React Native", "React", "Node.js", "Dashboard", "GPS"] },
      accessibility:  { title: "Accessibility App for Charts", category: "Mobile · Research", description: "App that makes data charts accessible for visually impaired people, converting visualizations into structured audio narration and haptic feedback. Awarded 1st place at the National Meeting of Women in Science.", tags: ["React Native", "WCAG", "Haptic", "Screen reader"] },
      "ai-dashboard": { title: "Web Dashboard with AI Agent", category: "Web · AI", description: "Web data analytics interface with an integrated AI agent — generates automatic insights, answers questions about the data, and suggests actions based on historical patterns.", tags: ["React", "Node.js", "LLM", "TypeScript"] },
      "rn-migration": { title: "React Native New Architecture Migration", category: "Mobile · Engineering", description: "Migration of a legacy app to the new React Native architecture (Fabric + TurboModules) with zero downtime — full dependency mapping, parallel branch, and gradual rollout. Result: 60% faster boot time.", tags: ["React Native", "Fabric", "TurboModules", "iOS", "Android"] },
    },
    workTabs: {
      fintech: "Finance",
      govtech: "Inspection",
      logistics: "Logistics",
      accessibility: "Accessibility",
      "ai-dashboard": "AI Dashboard",
      "rn-migration": "RN Migration",
    },
    experiences: {
      nomad: {
        sector: "Fintech · Investments",
        description: "Nomad is a fintech that lets Brazilians open US bank accounts and invest in the American market. I work directly on the app — the company's core product.",
        caseStudy: { challenge: "How do you build home screen widgets that show real-time balance and exchange rates without draining the battery, and without exposing sensitive data when the phone is locked?", solution: "I implemented Android widgets with an architecture that separates detail level by device state (locked vs unlocked), using WorkManager for efficient background updates.", result: "Widget in production showing portfolio and exchange data, respecting privacy and performance." },
        highlights: ["Android widgets for portfolio and exchange rates on the home screen", "React Native development for both Android and iOS", "International investment products with complex business rules", "Digital accessibility initiatives", "React Native/Android ecosystem updates and maintenance"],
      },
      aurea: {
        sector: "GovTech · Traffic",
        description: "Apps for DETRAN traffic agents, used in real field enforcement operations.",
        caseStudy: { challenge: "Agents needed to issue fines in locations without internet — but the data had to reach the server without loss or duplication.", solution: "Offline First with a local operation queue, smart sync on reconnect, and native integration with enforcement devices via Bluetooth/USB.", result: "App operational in the field with zero data loss and hardware integration." },
        highlights: ["Offline First architecture with local operation queue", "Native integration with physical enforcement devices via Bluetooth", "Automatic sync on reconnect with no data loss"],
      },
      mblabs: {
        sector: "Product · Mobile",
        description: "App development and maintenance. Highlight: the React Native architecture migration nobody wanted to touch.",
        caseStudy: { challenge: "Legacy app stuck on an old React Native version, with broken dependencies and outdated native code.", solution: "I mapped all critical dependencies, created a parallel migration branch, and updated in phases with gradual rollout.", result: "Migration completed with zero downtime, running on the new architecture with 60% faster boot time." },
        highlights: ["Migration to new React Native architecture (Fabric/TurboModules)", "Integration with native Android and iOS features", "Production incident support and resolution"],
      },
      gasola: {
        sector: "Logistics · Transportation",
        description: "Complete fleet tracking system — from the driver's app to the manager's dashboard.",
        caseStudy: { challenge: "Drivers travel for hours on highways with intermittent signal. The system needed to know where each truck was even without internet.", solution: "Mobile app with native GPS and local position queue, Node.js with batch sync API, and real-time React dashboard.", result: "Tracking working on routes with partial coverage, with complete history." },
        highlights: ["Mobile app with native GPS and local position queue", "Node.js backend API with batch sync", "Real-time React dashboard for fleet management"],
      },
      labvis: {
        sector: "Research · Accessibility",
        description: "React Native app to make data charts accessible for visually impaired people.",
        caseStudy: { challenge: "Charts are completely inaccessible for screen reader users — they're just images. How do you convey visual information in audio format?", solution: "App that converts charts into structured text descriptions and haptic feedback, letting users 'hear' the data.", result: "Prototype awarded 1st place at the National Meeting of Women in Science." },
        highlights: ["App that converts charts into structured audio narration", "Haptic feedback for data navigation", "Integration with native Android and iOS screen readers"],
      },
    },
    awards: [
      { title: "2nd Place — Serpro Hackathon 2020", description: "National technology competition", emoji: "🥈" },
      { title: "1st Place — 3rd National Meeting of Women in Science", description: "For the accessibility app for data charts", emoji: "🥇" },
    ],
    languages: [
      { name: "Portuguese", level: "Native", flag: "🇧🇷" },
      { name: "English", level: "Professional working proficiency", flag: "🇺🇸" },
      { name: "Spanish", level: "Professional working proficiency", flag: "🇪🇸" },
    ],
    education: [
      { institution: "Faculdade VINCIT", degree: "Specialization", field: "Software Architecture", period: "Nov 2024 – Jan 2025" },
      { institution: "CENES Pós-Graduação", degree: "Post-Graduation", field: "Software Engineering", period: "Jun 2023 – Jul 2024" },
      { institution: "Universidade Federal do Pará", degree: "Bachelor's Degree", field: "Biomedical Engineering", period: "2016 – 2023" },
    ],
  },
};

// ─── Hook to get localized works + experiences ────────────────────────────────

export function useLocalizedData() {
  const { lang } = useLang();
  const d = dataT[lang];

  const works: WorkItem[] = worksBase.map((w) => {
    const loc = d.works[w.id as keyof typeof d.works];
    return loc ? { ...w, ...loc } : w;
  });

  // Map experience id -> translation key
  const expKeyMap: Record<number, keyof typeof d.experiences> = {
    1: "nomad",
    2: "aurea",
    3: "mblabs",
    4: "gasola",
    5: "labvis",
  };

  const experiences = experiencesBase.map((exp) => {
    const key = expKeyMap[exp.id];
    const loc = key ? d.experiences[key] : undefined;
    return loc ? { ...exp, ...loc } : exp;
  });

  return {
    works,
    experiences,
    workTabs: d.workTabs,
    awards: d.awards,
    languages: d.languages,
    education: d.education,
  };
}

export type Translations = {
  [K in keyof typeof t.pt]: {
    [P in keyof typeof t.pt[K]]:
      typeof t.pt[K][P] extends object
        ? {
            [Q in keyof typeof t.pt[K][P]]: string;
          }
        : string;
  };
};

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
