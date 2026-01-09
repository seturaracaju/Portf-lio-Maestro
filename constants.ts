import { ProjectItem, ContextConnectionItem, MethodItem, IdeaItem, ContactInfo } from './types';

export const HEADER_INFO = {
  name: "Samuel Hipólito",
  subtitle: "O Maestro da IA • Consultoria Estratégica e Desenvolvimento Personalizado",
  tagline: "Tecnologia validada no setor público e médico, agora orquestrada para o cuidado na Educação Infantil."
};

export const ABOUT_TEXT = `
Como "Maestro da IA", minha atuação é pautada na confiança e na entrega de valor real. Trago para o ambiente escolar a robustez de sistemas que desenvolvi para o setor público (Prefeitura de Aracaju) e a precisão exigida pela área médica (Cirurgiões e Preparatórios para Revalida).
Para o contexto da Educação Infantil, adapto essa tecnologia para servir quem cuida: automatizando processos para que a professora tenha mais tempo de olhar nos olhos da criança.
`;

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    title: "Alê — Secretária Digital",
    category: "Atendimento Inteligente",
    icon: "Bot",
    problem: "Empresas e clínicas perdem oportunidades por demora no atendimento ou falhas na triagem inicial de clientes.",
    solution: "Um agente de conversação treinado para acolher, tirar dúvidas complexas e realizar agendamentos automaticamente. O sistema entende linguagem natural e mantém um tom de voz humano e empático, validado em clínicas médicas e eventos de grande porte.",
    schoolContext: "Para o Colégio Luz: Atua como uma extensão da secretaria no WhatsApp, respondendo dúvidas dos pais sobre cardápio, horários e eventos com a linguagem amorosa da escola, 24h por dia.",
    imageUrl: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?q=80&w=1000&auto=format&fit=crop" // Nova imagem de alta disponibilidade: Pessoa em comunicação digital
  },
  {
    title: "Exímia PDF & AprovaMed",
    category: "Análise de Dados e Conteúdo",
    icon: "FileSearch",
    problem: "Profissionais de alta performance (como médicos) perdem horas processando editais e grandes volumes de material técnico.",
    solution: "Uma tecnologia robusta de Processamento de Linguagem Natural que lê, estrutura e analisa documentos PDF complexos. No AprovaMed, ela 'lê' editais e provas para criar planos de estudo personalizados e quizzes técnicos para cirurgiões.",
    schoolContext: "Para o Colégio Luz: O motor de leitura da Exímia é adaptado para ler apostilas pedagógicas e sugerir às professoras atividades lúdicas, brincadeiras e histórias personalizadas baseadas no conteúdo da semana.",
    imageUrl: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?q=80&w=1000&auto=format&fit=crop" // Foco em foco/leitura/documentos
  },
  {
    title: "SGP SETUR",
    category: "Gestão de Processos",
    icon: "LayoutDashboard",
    problem: "A falta de visibilidade sobre etapas, prazos e responsáveis em grandes projetos gera atrasos e desperdício de recursos.",
    solution: "Sistema de Gestão de Projetos desenvolvido para a Secretaria de Turismo. Uma plataforma centralizada que organiza cronogramas, delega tarefas, monitora o uso de verbas e gera relatórios de status em tempo real para gestores públicos.",
    schoolContext: "Para o Colégio Luz: Trazemos essa organização profissional para os eventos escolares (Dia das Mães, Festas). Um painel claro para gerir fornecedores, tarefas e convidados, garantindo que nada seja esquecido.",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop" // Foco em gestão/dados/profissionalismo
  }
];

export const CONSULTING_IDEAS: IdeaItem[] = [
  {
    title: "Diário de Bordo Falado",
    description: "A professora grava um áudio de 30s sobre o dia da criança e a IA gera um relatório carinhoso e formatado para a agenda digital dos pais.",
    icon: "Mic"
  },
  {
    title: "Histórias Personalizadas",
    description: "A IA cria contos infantis onde o aluno é o protagonista da história, reforçando valores cristãos e o tema estudado na semana.",
    icon: "BookOpen"
  },
  {
    title: "Gestão de Eventos & Calendário",
    description: "Organização automatizada das listas de convidados, tarefas e cronogramas para as festividades da escola, reduzindo a carga da secretaria.",
    icon: "LayoutDashboard"
  },
  {
    title: "Radar do Desenvolvimento",
    description: "Monitoramento de marcos de crescimento (fala, coordenação) para gerar insights de evolução da criança para os pais e coordenação.",
    icon: "BarChart3"
  }
];

export const SCHOOL_CONTEXT_ITEMS: ContextConnectionItem[] = [
  {
    title: "Segurança de Dados",
    description: "Expertise trazida do setor público e médico. Dados de crianças são sagrados e tratados com segurança máxima.",
    icon: "Shield"
  },
  {
    title: "Mais Tempo para Cuidar",
    description: "A tecnologia automatiza a burocracia (relatórios, chamadas) para que a 'tia' foque 100% na criança.",
    icon: "User"
  },
  {
    title: "Decisões Claras",
    description: "Painéis de gestão para a diretoria acompanhar matrículas e satisfação dos pais em tempo real.",
    icon: "LayoutDashboard"
  },
  {
    title: "Personalização Real",
    description: "Soluções desenhadas para a rotina de uma escola de educação infantil, não softwares genéricos.",
    icon: "Workflow"
  }
];

export const METHODOLOGY_ITEMS: MethodItem[] = [
  {
    title: "1. Imersão & Escuta 360º",
    description: "Minha primeira etapa é entrevistar individualmente professores e colaboradores (administrativos e pedagógicos). Ouço quem vive a rotina para mapear dores reais e coletar feedbacks honestos, indo muito além das suposições."
  },
  {
    title: "2. Diagnóstico & Decisão Conjunta",
    description: "Sento com a direção para apresentar e cruzar os dados coletados com a equipe. Juntos, analisamos o cenário e decidimos quais soluções fazem sentido implementar, garantindo alinhamento total com a visão da escola."
  },
  {
    title: "3. Orquestração & Entrega",
    description: "Desenvolvo e configuro as soluções aprovadas na etapa anterior, garantindo que sejam simples de usar e que encantem os pais e apoiem a equipe."
  },
  {
    title: "4. Acompanhamento Contínuo",
    description: "Permaneço próximo após a entrega para garantir que a tecnologia esteja servindo às pessoas, ajustando o que for necessário."
  }
];

export const CONTACT_INFO: ContactInfo[] = [
  {
    label: "WhatsApp",
    value: "+55 79 99118-9938", 
    href: "https://wa.me/5579991189938?text=Ol%C3%A1,%20gostaria%20de%20conversar%20com%20o%20Maestro%20sobre%20o%20diagn%C3%B3stico%20de%20IA.",
    type: "whatsapp"
  },
  {
    label: "Instagram",
    value: "@omaestrodaia",
    href: "https://instagram.com/omaestrodaia",
    type: "link"
  },
  {
    label: "E-mail",
    value: "samuel@iacomexcelencia.com.br",
    href: "mailto:samuel@iacomexcelencia.com.br",
    type: "email"
  }
];

export const FOOTER_QUOTE = "Tecnologia invisível e eficiente, para que o cuidado com a criança seja o único protagonista.";