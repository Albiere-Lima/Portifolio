/**
 * =====================================================================
 *  PORTFOLIO_DATA — ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
 *  Todo texto, link e projeto do site vem daqui.
 * =====================================================================
 */
export const PORTFOLIO_DATA = {
  person: {
    name: "Albiere Lima",
    role: "Desenvolvedor Full-Stack | Java | TypeScript",
    headline: "Desenvolvo sistemas transparentes e eficientes.",
    headlineHighlight: "transparentes, eficientes",
    subtitle:
      "Desenvolvedor full-stack com foco em Java Backend e TypeScript Frontend. Transformo ideias complexas em soluções simples e bem estruturadas.",
    bio: [
      "Sou desenvolvedor há mais de 6 anos, trabalhando principalmente com Java, Spring Boot e TypeScript. Gosto de código limpo, sistemas bem arquitetados e soluções que resolvem problemas reais.",
      "Quando não estou programando, estou estudando, contribuindo para projetos open source ou explorando novas tecnologias.",
    ],
    location: "Brasil",
    available: true,
    availabilityText: "Disponível para novos projetos",
    unavailableText: "Agenda fechada no momento",
    avatar: "assets/Albiere.jpeg",
    cta: { primary: "Ver projetos", secondary: "Contato rápido" },
  },

  contact: {
    email: "albieredelima@gmail.com",
    whatsapp: "+5583987143154",
    whatsappMessage: "Olá! Vi seu portfólio e gostaria de conversar.",
    github: "https://github.com/Albiere-Lima",
    linkedin:"https://linkedin.com/in/albiere-lima-65b717315",
    footerTitle: "Vamos criar algo juntos?",
    footerText: "Me conte sobre sua ideia. Respondo em até 24 horas.",
  },

  nav: [
    { id: "inicio", label: "Início" },
    { id: "projetos", label: "Projetos" },
    { id: "sobre", label: "Sobre" },
    { id: "contato", label: "Contato" },
  ],

  categories: ["Todos", "Web", "Backend"],


  projects: [
    {
      title: "Transparency System",
      category: "Web",
      description: "Sistema de transparência para prestação de contas públicas.",
      details:
        "Plataforma web que permite o controle e acompanhamento de recursos públicos, oferecendo visualizações claras e acessíveis para a sociedade.",
      challenge:
        "Criar interfaces responsivas e acessíveis para diferentes dispositivos. Implementei navegação intuitiva e visualizações de dados complexos.",
      tags: ["TypeScript", "React", "CSS", "HTML"],
      cover: "https://picsum.photos/seed/transparency-system/1200/800",
      gallery: [],
      repo: "https://github.com/Albiere-Lima/TransparencySystem-FrontEnd",
      live: "https://albiere-lima.github.io/Portifolio/",
      featured: true,
    },
    {
      title: "Transparency System - BackEnd",
      category: "Backend",
      description: "API REST para o sistema de transparência.",
      details: "Serviço backend em Java com Spring Boot que fornece endpoints para gestão de recursos públicos e prestação de contas.",
      challenge:
        "Desenvolver uma API robusta e segura para lidar com dados públicos sensíveis. Utilizei Spring Security e validações rigorosas.",
      tags: ["Java", "Spring Boot", "REST API", "MySQL"],
      cover: "https://picsum.photos/seed/transparency-backend/1200/800",
      gallery: [],
      repo: "https://github.com/Albiere-Lima/TransparencySystem-BackEnd",
      live: "",
      featured: true,
    },
    {
      title: "Study Assistant",
      category: "Backend",
      description: "Sistema de apoio ao estudo com gerenciamento de tarefas.",
      details: "Backend que facilita o gerenciamento de estudos, oferecendo APIs para criação e acompanhamento de tarefas de estudo.",
      challenge:
        "Criar endpoints eficientes para gerenciamento de tarefas. Utilizei boas práticas de design de API e persistência de dados.",
      tags: ["Java", "Spring Boot", "PostgreSQL"],
      cover: "https://picsum.photos/seed/study-assistant/1200/800",
      gallery: [],
      repo: "https://github.com/Albiere-Lima/Study_Assistant_Backend",
      live: "",
      featured: false,
    },
    {
      title: "Site - Consientize IA",
      category: "Web",
      description: "Site institucional sobre ética na inteligência artificial.",
      details: "Página web responsiva educando sobre os impactos éticos da IA no trabalho e na sociedade.",
      challenge:
        "Desenvolver uma experiência de usuário educativa e acessível. Foco em conteúdo claro e navegação intuitiva.",
      tags: ["HTML", "CSS", "JavaScript"],
      cover: "https://picsum.photos/seed/consientize-ia/1200/800",
      gallery: [],
      repo: "https://github.com/Albiere-Lima/site-consientiza-o-ia",
      live: "https://albiere-lima.github.io/site-consientiza-o-ia/",
      featured: false,
    },
    {
      title: "Wrath Site",
      category: "Web",
      description: "Site pessoal/desenvolvimento web.",
      details: "Site estático desenvolvido como parte de práticas de desenvolvimento web.",
      tags: ["CSS", "HTML", "JavaScript"],
      cover: "https://picsum.photos/seed/wrath-site/1200/800",
      gallery: [],
      repo: "https://github.com/Albiere-Lima/Wrath-Site",
      live: "https://albiere-lima.github.io/Wrath-Site/",
      featured: false,
    },
    {
      title: "Transparency System - FrontEnd",
      category: "Web",
      description: "Interface de usuário para o sistema de transparência pública.",
      details:
        "Aplicação React que consumia uma API REST para exibir dados de recursos públicos de forma clara e acessível. Incluía gráficos interativos e tabelas responsivas.",
      challenge:
        "Consumir uma API complexa e renderizar dados públicos de forma intuitiva. Criei componentes reutilizáveis e gráficos dinâmicos usando Chart.js e CSS Grid.",
      tags: ["TypeScript", "React", "Chart.js", "CSS", "REST API"],
      cover: "https://picsum.photos/seed/transparency-frontend/1200/800",
      gallery: [],
      repo: "https://github.com/Albiere-Lima/TransparencySystem-FrontEnd",
      live: "https://albiere-lima.github.io/Portifolio/",
      featured: true,
    },
    {
      title: "Overflow Store App",
      category: "Web",
      description: "Aplicativo de loja para a comunidade Overflow Dev.",
      details:
        "Plataforma web para gerenciamento de produtos e pedidos, com área administrativa e interface de usuário responsiva. Conectava-se a uma API Spring Boot para CRUD de produtos.",
      challenge:
        "Desenvolver uma interface de compras intuitiva com carrinho de session e checkout. Implementei autenticação JWT e validação de formulários.",
      tags: ["TypeScript", "React", "Tailwind CSS", "JWT", "REST API"],
      cover: "https://picsum.photos/seed/overflow-store/1200/800",
      gallery: [],
      repo: "https://github.com/Albiere-Lima/Overflow-Dev-Store-Frontend",
      live: "",
      featured: false,
    },
    {
      title: "Flow PDV V2 - Frontend",
      category: "Web",
      description: "Sistema de ponto de venda responsivo.",
      details:
        "Aplicação web moderna para gestão de vendas, com interface intuitiva, controle de estoque e emissão de recibos. Desenvolvida com React e TypeScript.",
      challenge:
        "Criar interface de ponto de venda rápida e intuitiva, com foco em performance e usabilidade. Utilizei componentes reutilizáveis e estado local gerenciado com hooks.",
      tags: ["TypeScript", "React", "Vite", "CSS", "REST API"],
      cover: "https://picsum.photos/seed/flow-pdv-frontend/1200/800",
      gallery: [],
      repo: "https://github.com/Flow-Dev-s/Flow-PDV-V2-FrontEnd",
      live: "",
      featured: false,
    },
    {
      title: "Flow PDV V2 - Backend",
      category: "Backend",
      description: "API REST para sistema de ponto de venda.",
      details:
        "Serviço backend em Java com Spring Boot que fornece endpoints REST para gestão de produtos, vendas, estoque e relatórios. Inclui autenticação JWT e validações de negócio.",
      challenge:
        "Desenvolver uma API robusta e segura para operações de ponto de venda. Utilizei Spring Security, validações rigorosas e boas práticas de design de API REST.",
      tags: ["Java", "Spring Boot", "REST API", "MySQL", "JWT"],
      cover: "https://picsum.photos/seed/flow-pdv-backend/1200/800",
      gallery: [],
      repo: "https://github.com/Flow-Dev-s/Flow-PDV-V2-BackEnd",
      live: "",
      featured: false,
    },
  ],

  skills: [
    { name: "Java", icon: "code" },
    { name: "Spring Boot", icon: "server" },
    { name: "TypeScript", icon: "code" },
    { name: "React", icon: "layers" },
    { name: "PostgreSQL", icon: "database" },
    { name: "MySQL", icon: "database" },
    { name: "CSS", icon: "palette" },
    { name: "HTML", icon: "code" },
    { name: "Git", icon: "branch" },
    { name: "REST API", icon: "server" },
    { name: "Microservices", icon: "server" },
    { name: "API Design", icon: "code" },
  ],

  timeline: [
    { type: "work", title: "Desenvolvedor Full-Stack", place: "Autônomo", period: "2020 — Atual", text: "Desenvolvimento de sistemas web e APIs em Java e TypeScript." },
    { type: "edu", title: "Licenciatura em Ciências da Computação", place: "UFPB Campus IV", period: "2024 — Atual", text: "Formação em desenvolvimento de software, educação e sistemas computacionais." },
  ],
};

export type Project = (typeof PORTFOLIO_DATA.projects)[number];