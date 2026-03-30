export type Project = {
  slug: string;
  title: string;
  shortDesc: string;
  tags: string[];
  client: string;
  year: string;
  link: string;
  color: string;
  accent: string;
  subheading: string;
  longDesc: string;
};

export const projects: Project[] = [
  {
    slug: "koplai-ai",
    title: "Koplai AI",
    shortDesc: "Startup brasileira de criação de conteúdo com IA para marketing",
    tags: ["Brand Strategy", "Naming", "Identidade Visual", "Landing Page", "UX/UI", "MVP"],
    client: "Koplai",
    year: "2024",
    link: "koplai.ai",
    color: "#0d0618",
    accent: "#7c3aed",
    subheading: "Clareza de posicionamento em um mercado saturado",
    longDesc:
      "A Koplai nasceu dentro de uma operação real de marketing com o objetivo de centralizar e acelerar toda a produção de conteúdo, transformando tarefas dispersas em um fluxo único, rápido e orientado à performance. O desafio da marca não era criar um software — era se destacar em um mercado saturado e previsível, chegando com clareza de posicionamento e transmitindo modernidade, agilidade e acessibilidade. O trabalho foi pautado em três pilares: posicionamento estratégico, acessibilidade e diferenciação. A Koplai foi posicionada como uma solução clara, intuitiva e orientada à performance, com foco em agências de marketing e criadores de conteúdo jovens que buscam velocidade e familiaridade com tecnologia. O logotipo representa simultaneamente a letra K e um livro aberto em movimento, simbolizando conhecimento, evolução e novas oportunidades.",
  },
  {
    slug: "codorna",
    title: "Codorna",
    shortDesc: "Fintech brasileira de controle financeiro integrada ao WhatsApp",
    tags: ["Brand Strategy", "Naming", "Identidade Visual", "Motion", "Landing Page", "MVP"],
    client: "Codorna",
    year: "2025",
    link: "codorna.app",
    color: "#050f08",
    accent: "#22c55e",
    subheading: "O controle financeiro que cabe no WhatsApp",
    longDesc:
      "Fintech essencialmente brasileira — na linguagem, no comportamento e na forma de transformar o controle financeiro em algo leve, acessível e presente no dia a dia dos jovens. Integrada ao WhatsApp, a Codorna usa inteligência artificial para acompanhar entradas e saídas, criar metas financeiras, organizar gastos por categorias e gerar relatórios com insights que ajudam o usuário a entender, planejar e evoluir sua vida financeira — sem planilhas, sem aplicativos, sem complicação. O desafio foi traduzir uma linguagem técnica e tradicionalmente complexa para uma comunicação jovem, próxima e descomplicada. O resultado é uma marca com personalidade, presença e clareza, que transforma o controle financeiro em um hábito natural.",
  },
  {
    slug: "beautydesk",
    title: "BeautyDesk",
    shortDesc: "CRM desenvolvido especialmente para salões de beleza",
    tags: ["Brand Strategy", "Naming", "Identidade Visual", "UX/UI", "Web Design", "MVP"],
    client: "BeautyDesk",
    year: "2025",
    link: "beautydesk.com.br",
    color: "#1a0812",
    accent: "#ec4899",
    subheading: "Gestão que libera o profissional para crescer",
    longDesc:
      "CRM desenvolvido especialmente para salões de beleza, nascido da visão de um profissional com ampla experiência em marketing para o setor, que identificou uma lacuna crítica no mercado: não bastava atrair clientes, era necessário estruturar a operação para sustentar o crescimento. A BeautyDesk surge para atuar diretamente na organização, controle e produtividade dos salões, simplificando financeiro, agendamentos, gestão de clientes, estoque e mais. A identidade foi criada para representar organização, controle e evolução — com formas contínuas e suaves que simbolizam o fluxo dos processos e uma operação clara, funcional e previsível. A BeautyDesk é mais do que um CRM: representa uma nova mentalidade de gestão, onde controle, simplicidade e crescimento caminham juntos.",
  },
  {
    slug: "youh",
    title: "Youh",
    shortDesc: "Marca de activewear feminina fundada em Salvador-BA",
    tags: ["Brand Strategy", "Naming", "Identidade Visual", "Motion"],
    client: "Youh",
    year: "2025",
    link: "youh.com.br",
    color: "#120800",
    accent: "#f97316",
    subheading: "Lifestyle, constância e identidade",
    longDesc:
      "Marca de activewear fundada em Salvador-BA, criada e inspirada na história real de uma mulher que decidiu mudar sua vida começando por ela mesma. Sua fundadora transformou uma jornada pessoal de saúde e autoestima em uma marca com propósito real. A YOUH foi posicionada no nicho de fitness fashion para o público feminino, alcançando tanto atletas quanto mulheres que buscam um estilo de vida saudável e estético. Por ser uma marca dinâmica, o trabalho apostou em uma wordmark como logo principal, acompanhada de uma série de assinaturas visuais para diferentes pontos de interação com o público. A YOUH não vende roupas. Vende lifestyle, constância e identidade.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
