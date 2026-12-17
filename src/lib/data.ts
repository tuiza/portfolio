// ─── Identidade ───────────────────────────────────────────────────────────────

export const studio = {
  name: "Tuiza Studio",
  domain: "tuiza.dev",
  url: "https://tuiza.dev",
  slogan: "Building mobile, web and AI-powered digital products.",
  description:
    "Estúdio independente de desenvolvimento de software liderado por Luiza Marlene Oliveira Dias.",
};

export const personalInfo = {
  name: "Luiza Marlene Oliveira Dias",
  shortName: "Luiza Marlene",
  role: "Founder & Software Engineer",
  tagline: "React Native · Android · Web · AI",
  shortBio:
    "Estúdio independente especializado em apps mobile, produtos web e soluções com IA. Do zero à produção.",
  bio: "Comecei na Engenharia Biomédica querendo entender como a tecnologia pode mudar vidas. Acabei descobrindo que o lugar onde isso mais acontece é no bolso das pessoas — no celular. Hoje lidero a Tuiza Studio, onde desenvolvo produtos digitais para empresas e founders que precisam construir, escalar ou corrigir o que não está funcionando. Já passei por fintech, govtech, logística e pesquisa de acessibilidade. Cada contexto me ensinou algo que nenhum curso ensina.",
  location: "Belém, Pará, Brasil",
  email: "luiza8.marlene@gmail.com",
  linkedin: "https://www.linkedin.com/in/luizamarlene",
  github: "https://github.com/tuiza",
  availability: "Aceitando novos projetos",
};

// ─── Trabalhos / Galeria ───────────────────────────────────────────────────────

export type WorkItem = {
  id: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  mockupType: "fintech" | "govtech" | "logistics" | "accessibility" | "web" | "ai";
  accentColor: string;
  year: string;
};

export const works: WorkItem[] = [
  {
    id: "fintech",
    title: "App de Finanças — Investimentos Internacionais",
    category: "Mobile · Fintech",
    tags: ["React Native", "Android", "iOS", "Widgets Android", "Fintech"],
    description:
      "App mobile de investimentos no mercado internacional. Desenvolvi tanto para Android quanto para iOS com React Native, além de widgets nativos de tela inicial para Android — mostrando saldo e cotações em tempo real, com controle de privacidade por estado do dispositivo (bloqueado vs desbloqueado).",
    mockupType: "fintech",
    accentColor: "#6366f1",
    year: "2025",
  },
  {
    id: "govtech",
    title: "App de Fiscalização de Campo",
    category: "Mobile · GovTech",
    tags: ["React Native", "Offline First", "Integração Nativa", "Android"],
    description:
      "App mobile para operações de fiscalização em campo, funcionando mesmo sem internet. Implementei arquitetura Offline First com fila local de operações e integração nativa com dispositivos físicos de fiscalização via Bluetooth.",
    mockupType: "govtech",
    accentColor: "#0ea5e9",
    year: "2024",
  },
  {
    id: "logistics",
    title: "Sistema de Rastreamento de Frota",
    category: "Full Stack · Logística",
    tags: ["React Native", "React", "Node.js", "Dashboard", "GPS"],
    description:
      "Sistema completo do zero — app mobile para motoristas com GPS e Offline First, API backend em Node.js com sincronização em batch e dashboard web em React para gestão da frota em tempo real.",
    mockupType: "logistics",
    accentColor: "#10b981",
    year: "2022",
  },
  {
    id: "accessibility",
    title: "App de Acessibilidade para Gráficos",
    category: "Mobile · Pesquisa",
    tags: ["React Native", "WCAG", "Háptico", "Leitor de tela"],
    description:
      "App que torna gráficos de dados acessíveis para pessoas com deficiência visual, convertendo visualizações em narração auditiva estruturada e feedback háptico. Premiado com 1º lugar no Encontro Nacional de Mulheres na Ciência.",
    mockupType: "accessibility",
    accentColor: "#f59e0b",
    year: "2021",
  },
  {
    id: "ai-dashboard",
    title: "Dashboard Web com Agente IA",
    category: "Web · AI",
    tags: ["React", "Node.js", "LLM", "TypeScript"],
    description:
      "Interface web de análise de dados com agente de IA integrado — gera insights automáticos, responde perguntas sobre os dados e sugere ações com base no histórico.",
    mockupType: "ai",
    accentColor: "#a855f7",
    year: "2024",
  },
  {
    id: "rn-migration",
    title: "Migração para Nova Arquitetura React Native",
    category: "Mobile · Engenharia",
    tags: ["React Native", "Fabric", "TurboModules", "iOS", "Android"],
    description:
      "Migração de app legado para a nova arquitetura do React Native (Fabric + TurboModules) sem downtime — com mapeamento completo de dependências, branch paralela e rollout gradual. Resultado: 60% menos tempo de boot.",
    mockupType: "web",
    accentColor: "#ec4899",
    year: "2023",
  },
];

// ─── Serviços ──────────────────────────────────────────────────────────────────

export const services = [
  {
    icon: "smartphone",
    title: "App Mobile",
    subtitle: "iOS & Android",
    description:
      "Do zero à loja. React Native para iOS e Android, com código que sustenta em produção — performance nativa, arquitetura limpa.",
    detail: "Ideal para startups e empresas lançando ou evoluindo um produto mobile.",
    accent: "#a78bfa",
  },
  {
    icon: "globe",
    title: "Produto Web",
    subtitle: "React · Node.js",
    description:
      "Sistemas, dashboards e plataformas web. Full Stack quando precisa, com foco em usabilidade e manutenção a longo prazo.",
    detail: "Para times que precisam de um produto web funcional, não só uma landing page.",
    accent: "#38bdf8",
  },
  {
    icon: "brain",
    title: "AI-powered Features",
    subtitle: "LLM · Agentes · Automação",
    description:
      "Integração de IA em produtos existentes — geração de conteúdo, análise de dados, agentes autônomos e automação de processos.",
    detail: "Para times que querem usar IA de verdade, não só um chatbox.",
    accent: "#34d399",
  },
  {
    icon: "layout",
    title: "Arquitetura & Code Review",
    subtitle: "Refatoração · Migração",
    description:
      "Revisão técnica, refatoração de código legado e migração de versões sem quebrar o que está funcionando.",
    detail: "Para times que herdaram uma codebase difícil ou querem escalar com segurança.",
    accent: "#fbbf24",
  },
  {
    icon: "accessibility",
    title: "Acessibilidade Digital",
    subtitle: "WCAG · Mobile · Web",
    description:
      "Auditoria e implementação de acessibilidade. Não só conformidade — é fazer o produto funcionar para mais gente.",
    detail: "Para empresas que precisam atender requisitos de acessibilidade ou ampliar público.",
    accent: "#f472b6",
  },
  {
    icon: "zap",
    title: "Performance & Estabilidade",
    subtitle: "Diagnóstico · Otimização",
    description:
      "App lento, crashando ou consumindo bateria demais? Faço diagnóstico e resolvo — com métricas antes e depois.",
    detail: "Para apps já em produção com problemas técnicos recorrentes.",
    accent: "#22d3ee",
  },
];

// ─── Estudos de caso / Experiências ───────────────────────────────────────────

export const experiences = [
  {
    id: 1,
    company: "Nomad",
    companyUrl: "https://www.nomadglobal.com/",
    role: "Mobile Developer Pleno",
    period: "Mar 2025 – Dez 2026",
    type: "Remoto",
    sector: "Fintech · Investimentos",
    description:
      "Nomad é uma fintech que permite brasileiros abrirem conta nos EUA e investirem no mercado americano. Trabalho diretamente no app — o produto principal da empresa.",
    caseStudy: {
      challenge:
        "Como criar widgets de tela inicial que mostram saldo e cotações em tempo real sem drenar bateria e sem expor dados sensíveis quando o celular está bloqueado?",
      solution:
        "Implementei widgets Android com arquitetura que separa o nível de detalhe por estado do dispositivo (bloqueado vs desbloqueado), usando WorkManager para atualização eficiente em background.",
      result:
        "Widget em produção com dados de portfólio e câmbio, respeitando privacidade e performance.",
    },
    tags: ["React Native", "Android", "Widgets", "Fintech", "Acessibilidade"],
    highlights: [
      "Widgets Android para portfólio e câmbio na tela inicial",
      "Desenvolvimento para Android e iOS com React Native",
      "Produtos de investimento internacional com regras de negócio complexas",
      "Iniciativas de acessibilidade digital",
      "Atualização e manutenção do ecossistema React Native/Android",
    ],
    color: "#6366f1",
    appType: "fintech",
    current: true,
  },
  {
    id: 2,
    company: "AUREA PHIGITAL",
    companyUrl: "https://www.aureaphygital.com/",
    role: "React Native Developer Pleno",
    period: "Mar 2024 – Fev 2025",
    type: "Belém, PA",
    sector: "GovTech · Trânsito",
    description:
      "Apps para agentes de trânsito do DETRAN, usados em campo em operações reais de fiscalização.",
    caseStudy: {
      challenge:
        "Agentes precisavam emitir multas em locais sem internet — mas os dados precisavam chegar ao servidor sem perda e sem duplicidade.",
      solution:
        "Offline First com fila local de operações, sincronização inteligente ao reconectar e integração nativa com dispositivos de fiscalização via Bluetooth/USB.",
      result:
        "App operacional em campo com zero perda de dados e integração com hardware de fiscalização.",
    },
    tags: ["React Native", "Offline First", "Integração Nativa", "GovTech"],
    highlights: [
      "Arquitetura Offline First com fila local de operações",
      "Integração nativa com dispositivos físicos de fiscalização via Bluetooth",
      "Sincronização automática ao reconectar sem perda de dados",
    ],
    color: "#0ea5e9",
    appType: "govtech",
    current: false,
  },
  {
    id: 3,
    company: "MB Labs",
    companyUrl: "https://mblabs.com.br/",
    role: "React Native & React Developer",
    period: "Jan 2023 – Mar 2024",
    type: "Remoto",
    sector: "Produto · Mobile",
    description:
      "Desenvolvimento e sustentação de apps. Destaque para a migração de arquitetura React Native que ninguém queria tocar.",
    caseStudy: {
      challenge:
        "App legado travado numa versão antiga do React Native, com dependências quebradas e código nativo desatualizado.",
      solution:
        "Mapeei todas as dependências críticas, criei branch de migração paralela e fiz a atualização em fases com rollout gradual.",
      result:
        "Migração concluída sem downtime, rodando na arquitetura nova com 60% menos tempo de boot.",
    },
    tags: ["React Native", "TypeScript", "React", "iOS", "Android"],
    highlights: [
      "Migração para nova arquitetura React Native (Fabric/TurboModules)",
      "Integração com recursos nativos de Android e iOS",
      "Sustentação e resolução de incidentes em produção",
    ],
    color: "#a855f7",
    appType: "mobile",
    current: false,
  },
  {
    id: 4,
    company: "Gasola",
    companyUrl: "https://tnspay.com.br/tns-pay-combustivel",
    role: "Full Stack Developer",
    period: "Ago 2021 – Jan 2023",
    type: "Remoto",
    sector: "Logística · Transporte",
    description:
      "Sistema completo para rastreamento de frota — do app do motorista ao dashboard do gestor.",
    caseStudy: {
      challenge:
        "Motoristas dirigem por horas em rodovias com sinal intermitente. O sistema precisava saber onde cada caminhão estava mesmo sem internet.",
      solution:
        "App mobile com GPS nativo e fila local de posições, Node.js com API de sincronização em batch, e dashboard React em tempo real.",
      result:
        "Rastreamento funcionando em rotas com cobertura parcial, com histórico completo.",
    },
    tags: ["React Native", "React", "Node.js", "TypeScript", "Full Stack"],
    highlights: [
      "App mobile com GPS nativo e fila local de posições",
      "API backend em Node.js com sincronização em batch",
      "Dashboard React em tempo real para gestão da frota",
    ],
    color: "#10b981",
    appType: "logistics",
    current: false,
  },
  {
    id: 5,
    company: "UFPA — LABVIS",
    companyUrl: "https://labvis.ufpa.br/",
    role: "Estagiária de Desenvolvimento",
    period: "Nov 2020 – Dez 2021",
    type: "Belém, PA",
    sector: "Pesquisa · Acessibilidade",
    description:
      "App React Native para tornar gráficos de dados acessíveis para pessoas com deficiência visual.",
    caseStudy: {
      challenge:
        "Gráficos são completamente inacessíveis para quem usa leitor de tela — são só imagens. Como transmitir informação visual em formato auditivo?",
      solution:
        "App que converte gráficos em descrições textuais estruturadas e feedback háptico, permitindo ao usuário 'ouvir' os dados.",
      result:
        "Protótipo premiado com 1º lugar no Encontro Nacional de Mulheres na Ciência.",
    },
    tags: ["React Native", "Acessibilidade", "WCAG", "Pesquisa"],
    highlights: [
      "App que converte gráficos em narração auditiva estruturada",
      "Feedback háptico para navegação por dados",
      "Integração com leitores de tela nativos de Android e iOS",
    ],
    color: "#f59e0b",
    appType: "accessibility",
    current: false,
  },
];

// ─── Outros ───────────────────────────────────────────────────────────────────

export const education = [
  {
    institution: "Faculdade VINCIT",
    degree: "Especialização",
    field: "Arquitetura de Software",
    period: "Nov 2024 – Jan 2025",
  },
  {
    institution: "CENES Pós-Graduação",
    degree: "Pós-Graduação",
    field: "Engenharia de Software",
    period: "Jun 2023 – Jul 2024",
  },
  {
    institution: "Universidade Federal do Pará",
    degree: "Bacharelado",
    field: "Engenharia Biomédica",
    period: "2016 – 2023",
  },
];

export const certifications = [
  "React: Function Components, uma abordagem moderna",
  "QA de Acessibilidade Digital",
  "Arquitetura CSS: Descomplicando os problemas",
  "Curso de Espanhol Avançado",
  "1º Bootcamp Luiza <CODE>",
];

export const awards = [
  {
    title: "2º Lugar — Hackaton Serpro 2020",
    description: "Competição nacional de tecnologia",
    emoji: "🥈",
  },
  {
    title: "1º Lugar — 3º Encontro Nacional de Mulheres na Ciência",
    description: "Pelo app de acessibilidade para gráficos de dados",
    emoji: "🥇",
  },
];

export const languages = [
  { name: "Português", level: "Nativo", flag: "🇧🇷" },
  { name: "Inglês", level: "Profissional Pleno", flag: "🇺🇸" },
  { name: "Espanhol", level: "Profissional Pleno", flag: "🇪🇸" },
];
