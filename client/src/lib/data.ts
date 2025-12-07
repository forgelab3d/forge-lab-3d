export const branding = {
  name: "ForgeLab3D",
  tagline: "Engenharia, Arte e Precisão em cada Camada.",
  positioning: "Especialista em UX, branding, copywriting, negócios digitais e impressão 3D.",
  message: "Transformamos ideias digitais em objetos físicos de alta qualidade, com precisão técnica e acabamento artesanal.",
  whatsapp: "5511999999999" // Placeholder
};

export const categories = [
  {
    id: "colecionaveis",
    name: "Colecionáveis",
    description: "Super-heróis, Animes, Figures e Bustos de alta fidelidade.",
    image: "superhero_bust_3d_print.png"
  },
  {
    id: "casa-decoracao",
    name: "Casa e Decoração",
    description: "Vasos, luminárias e itens de organização com design exclusivo.",
    image: "modern_3d_printed_vase.png"
  },
  {
    id: "pecas-tecnicas",
    name: "Peças Técnicas & Projetos",
    description: "Engrenagens, suportes, peças de reposição e prototipagem.",
    image: "mechanical_3d_printed_parts.png"
  },
  {
    id: "acessorios",
    name: "Acessórios & Brindes",
    description: "Chaveiros, tags e itens personalizados para empresas e eventos.",
    image: "cinematic_3d_printing_close-up.png" // Placeholder
  },
  {
    id: "cosplay",
    name: "Cosplay & Props",
    description: "Máscaras, acessórios e réplicas para seu setup ou fantasia.",
    image: "superhero_bust_3d_print.png" // Reuse for now
  }
];

export const products = [
  {
    id: "suporte-headset",
    category: "acessorios",
    name: "Suporte de Headset Geométrico",
    shortDescription: "Design minimalista que protege seu equipamento.",
    benefits: ["Evita deformação das espumas", "Organiza seu setup", "Design moderno low-poly"],
    specs: "PLA Premium, 25cm altura, base estável.",
    image: "headset_stand.jpg" // Placeholder
  },
  {
    id: "vaso-voronoi",
    category: "casa-decoracao",
    name: "Vaso Decorativo Voronoi",
    shortDescription: "Uma peça de arte matemática para sua sala.",
    benefits: ["Design impossível de fabricar em cerâmica", "Leve e resistente", "Ideal para flores secas ou artificiais"],
    specs: "PLA Silk ou Matte, 20cm altura.",
    image: "modern_3d_printed_vase.png"
  },
  {
    id: "busto-heroi",
    category: "colecionaveis",
    name: "Busto Herói Escala 1/10",
    shortDescription: "Riqueza de detalhes para colecionadores exigentes.",
    benefits: ["Camadas invisíveis (0.1mm)", "Pronto para pintura ou acabamento metálico", "Resina ou PLA de alta resolução"],
    specs: "Resina ABS-Like ou PLA+, 15cm.",
    image: "superhero_bust_3d_print.png"
  },
  {
    id: "engrenagem-reposicao",
    category: "pecas-tecnicas",
    name: "Engrenagem de Reposição Customizada",
    shortDescription: "Recupere equipamentos antigos com peças novas.",
    benefits: ["Mais resistente que a original", "Medidas exatas", "Material de engenharia (PETG/ABS)"],
    specs: "PETG de alta resistência mecânica.",
    image: "mechanical_3d_printed_parts.png"
  }
];

export const testimonials = [
  {
    name: "Ricardo S.",
    role: "Colecionador",
    text: "A qualidade do acabamento do busto me surpreendeu. Não dá pra ver as linhas de impressão. Trabalho de profissional mesmo!",
    rating: 5
  },
  {
    name: "Amanda L.",
    role: "Arquiteta",
    text: "Os vasos que encomendei deram um toque super moderno no projeto do meu cliente. Entrega rápida e muito bem embalado.",
    rating: 5
  },
  {
    name: "TechSolutions Ltda",
    role: "Empresa Parceira",
    text: "Precisávamos de 50 chaveiros personalizados para um evento urgente e a ForgeLab3D entregou antes do prazo com qualidade impecável.",
    rating: 5
  }
];

export const faq = [
  {
    question: "Qual o prazo médio de entrega?",
    answer: "Para itens do catálogo, o prazo médio é de 3 a 5 dias úteis para produção. Projetos personalizados dependem da complexidade da modelagem, variando de 7 a 15 dias."
  },
  {
    question: "Quais materiais vocês utilizam?",
    answer: "Trabalhamos principalmente com PLA (biodegradável e rígido), PETG (resistente a impacto e temperatura) e Resina (para alta fidelidade de detalhes). Escolhemos o material ideal para a função da sua peça."
  },
  {
    question: "Vocês enviam para todo o Brasil?",
    answer: "Sim! Enviamos via Correios ou transportadora para todo o território nacional, com embalagem reforçada para garantir que chegue intacto."
  },
  {
    question: "Como peço um orçamento personalizado?",
    answer: "Basta nos enviar uma mensagem no WhatsApp com sua ideia, desenho ou arquivo 3D (STL/OBJ). Se não tiver o arquivo, nós modelamos para você!"
  }
];
