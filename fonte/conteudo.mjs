/**
 * Textos públicos do site univerSUS.
 * Fonte: referencias/univerSUS_Reformulacao_Textual.txt (reformulação textual).
 * Grafia pública da marca: univerSUS. Ajuste somente com autorização do responsável.
 * Não inclua estatísticas, clientes, depoimentos, certificações ou integrações não comprovadas.
 */

export const marca = {
  nome: "univerSUS",
  assinatura: "Inteligência em saúde. Cuidado com as pessoas.",
  descricao:
    "Plataforma de gestão populacional, atividades em campo, inteligência epidemiológica e promoção da saúde.",
};

export const ctaDemonstracao = "Solicitar demonstração";
export const ctaSolucoes = "Explorar soluções";
export const ctaConhecerSolucao = "Conhecer a solução";

/* ---------- 02. Página inicial ---------- */
export const hero = {
  sobretitulo: "Gestão e inteligência em saúde",
  titulo: ["Conheça sua população.", "Planeje ações de saúde com mais clareza."],
  descricao:
    "Do cadastro de uma família à avaliação das ações no território, o univerSUS reúne informações, visitas, encaminhamentos e indicadores para ajudar sua equipe a definir prioridades e dar continuidade ao acompanhamento das pessoas.",
  marcadores: ["Visão da população", "Organização das visitas", "Decisões apoiadas por dados"],
  visual: {
    rotulos: ["Famílias", "Visitas", "Cobertura", "Indicadores"],
    descricao: "Representação da conexão entre famílias, visitas, cobertura territorial e indicadores.",
  },
  rolar: "Conhecer os benefícios da plataforma",
};

/** Faixa animada: decorativa, oculta para tecnologias assistivas. */
export const faixa = ["População", "Campo", "Indicadores", "Educação em saúde"];

export const beneficios = {
  sobretitulo: "Benefícios para sua instituição",
  titulo: "Mais conhecimento sobre quem precisa de acompanhamento.",
  descricao:
    "Reúna o trabalho cotidiano das equipes e a visão da gestão em uma trajetória que começa nas pessoas e continua no planejamento das próximas ações.",
  cartoes: [
    { titulo: "Pessoas e famílias", texto: "Conheça a composição familiar, as necessidades registradas e as condições de vulnerabilidade para orientar o acompanhamento.", icone: "users" },
    { titulo: "Cobertura territorial", texto: "Visualize domicílios, microáreas e visitas pendentes para identificar onde a atenção precisa chegar.", icone: "map-pinned" },
    { titulo: "Organização das equipes", texto: "Planeje agendas e rotas, registre atividades em campo e acompanhe o que foi realizado.", icone: "route" },
    { titulo: "Indicadores para decidir", texto: "Consulte painéis, mapas e alertas para avaliar situações prioritárias com base nas informações registradas.", icone: "chart" },
    { titulo: "Continuidade das visitas", texto: "Consulte o histórico, acompanhe encaminhamentos e organize retornos e reavaliações.", icone: "history" },
    { titulo: "Educação em saúde", texto: "Planeje ações educativas, registre a participação das comunidades e avalie o aprendizado relatado.", icone: "book-open-check" },
  ],
};

export const ecossistema = {
  sobretitulo: "Ecossistema univerSUS",
  titulo: "Uma família, um território, uma trajetória de acompanhamento.",
  texto:
    "O registro de uma visita ganha contexto quando se relaciona com as informações da família, as condições do domicílio e as prioridades do território. Esse conhecimento ajuda profissionais e gestores a planejar os próximos passos.",
  instrucao: "Selecione uma dimensão para explorar como ela contribui para o acompanhamento da população.",
  visaoGeral: {
    rotulo: "Visão geral",
    titulo: "Cada informação tem um contexto.",
    texto:
      "Cadastros, atividades em campo, indicadores e ações educativas permitem compreender necessidades e acompanhar a atuação institucional em conjunto.",
  },
  rotuloSelecionada: "Dimensão selecionada",
  controleRetorno: "Voltar à visão geral",
  nota: "O diagrama ilustra as dimensões de gestão da plataforma, não sua arquitetura técnica ou integrações com sistemas externos.",
  dimensoes: [
    { id: "cidadaos", nome: "Cidadãos", descricao: "Consulte os registros de identificação, condições de vulnerabilidade e histórico de acompanhamentos da pessoa.", icone: "user-round" },
    { id: "familias", nome: "Famílias", descricao: "Relacione membros, vínculos familiares, renda e condições sociais ao domicílio de referência.", icone: "users" },
    { id: "domicilios", nome: "Domicílios", descricao: "Localize moradias e conheça as condições habitacionais, de água, esgoto, resíduos e ambiente registradas em campo.", icone: "house" },
    { id: "profissionais", nome: "Profissionais", descricao: "Organize agendas, rotas e visitas; registre orientações, encaminhamentos e retornos.", icone: "stethoscope" },
    { id: "instituicoes", nome: "Instituições", descricao: "Relacione unidades, equipes e instituições parceiras às atividades registradas.", icone: "building-2" },
    { id: "territorios", nome: "Territórios", descricao: "Consulte microáreas, cobertura das visitas e distribuição das vulnerabilidades identificadas.", icone: "map-pinned" },
    { id: "indicadores", nome: "Indicadores", descricao: "Acompanhe medidas de produção, cobertura e situações epidemiológicas e territoriais nos painéis da plataforma.", icone: "chart" },
    { id: "promocao-da-saude", nome: "Promoção da saúde", descricao: "Planeje iniciativas educativas, organize materiais, registre a execução e avalie a participação e o aprendizado.", icone: "heart-handshake" },
  ],
};

export const ciclo = {
  titulo: "Da visita de hoje ao planejamento de amanhã.",
  descricao:
    "As informações registradas pelas equipes ajudam a conhecer o território, organizar prioridades e avaliar a execução das ações. O que se aprende em cada ciclo orienta o seguinte.",
  etapas: [
    { titulo: "Conhecer", detalhe: "Cadastros e levantamento de necessidades." },
    { titulo: "Localizar", detalhe: "Microáreas, domicílios e cobertura das visitas." },
    { titulo: "Planejar", detalhe: "Prioridades, agendas e rotas de acompanhamento." },
    { titulo: "Acompanhar", detalhe: "Visitas, orientações e encaminhamentos." },
    { titulo: "Avaliar", detalhe: "Indicadores, alertas e registros de execução." },
    { titulo: "Replanejar", detalhe: "Retornos, reavaliações e próximas ações." },
  ],
  fechamento:
    "A plataforma organiza informações e automatiza rotinas previstas. A interpretação dos dados e as decisões de saúde permanecem sob responsabilidade dos profissionais e gestores.",
};

export const solucoesSecao = {
  sobretitulo: "Soluções",
  titulo: "Quatro soluções que acompanham o trabalho da saúde.",
  descricao:
    "Conhecimento da população, organização das visitas, análise de indicadores e educação em saúde. Explore cada solução e veja como ela se relaciona com as necessidades da sua instituição.",
};

export const segmentosSecao = {
  sobretitulo: "Segmentos de atuação",
  titulo: "Encontre a solução para a realidade da sua instituição.",
  descricao:
    "Da gestão municipal às organizações que acompanham populações específicas, conheça as aplicações possíveis do univerSUS para diferentes responsabilidades em saúde.",
  instrucao: "Explore cada perfil para conhecer as capacidades relacionadas.",
  nota: "Os perfis descrevem públicos potenciais, não uma lista de clientes. A adequação à estrutura, escala e integrações de cada instituição deve ser avaliada.",
  rotuloRecursos: "Recursos relacionados",
};

export const chamadaInicio = {
  titulo: "Vamos entender os desafios da sua gestão em saúde?",
  texto:
    "Compartilhe as necessidades da sua instituição. Em uma demonstração, conheça os recursos relacionados ao seu trabalho e avalie como eles podem se ajustar à sua realidade.",
};

/* ---------- 03. Sobre ---------- */
export const sobre = {
  sobretitulo: "Sobre o univerSUS",
  titulo: "Tecnologia a serviço de quem planeja e acompanha a saúde da população.",
  texto:
    "Uma equipe que visita famílias precisa conhecer a história de cada atendimento. Quem coordena a saúde precisa compreender a cobertura, as necessidades e as prioridades do território. O univerSUS conecta essas perspectivas em uma plataforma de gestão e inteligência em saúde.",
  marcadores: ["Conhecimento populacional", "Trabalho em campo", "Planejamento em saúde"],
  proposta: {
    titulo: "Conhecer melhor para dar continuidade ao acompanhamento.",
    paragrafos: [
      "O univerSUS reúne informações de cidadãos, famílias, domicílios, profissionais e instituições com os registros de visitas, indicadores e atividades educativas. Assim, o trabalho das equipes pode ser compreendido em seu contexto, do domicílio ao território.",
      "A plataforma apoia a organização do trabalho e a avaliação das informações. Não presta atendimento clínico nem substitui a avaliação dos profissionais responsáveis.",
    ],
  },
  agrupamentos: {
    titulo: "Diferentes perspectivas sobre a mesma população.",
    itens: [
      { titulo: "Cidadãos e famílias", texto: "Conheça vínculos, necessidades registradas e histórico de acompanhamento.", icone: "users" },
      { titulo: "Domicílios e territórios", texto: "Relacione localização, condições de moradia e cobertura das atividades em campo.", icone: "house" },
      { titulo: "Profissionais e instituições", texto: "Organize a atuação das equipes e os registros associados a unidades e instituições parceiras.", icone: "building-2" },
      { titulo: "Informação e indicadores", texto: "Consulte painéis, alertas e mapas para avaliar prioridades e acompanhar ações.", icone: "chart" },
      { titulo: "Educação e promoção da saúde", texto: "Organize atividades, materiais, participantes e avaliações para planejar próximas iniciativas.", icone: "book-open-check" },
    ],
  },
  encerramento: {
    titulo: "Informação que acompanha o trabalho das equipes.",
    texto:
      "Conheça as soluções da plataforma e explore o percurso que começa no cadastro, passa pelas visitas e chega à avaliação das ações em saúde.",
  },
  chamada: {
    titulo: "Conheça a plataforma a partir da sua realidade.",
    texto:
      "Converse com nossa equipe sobre o que sua instituição precisa acompanhar e os recursos que podem apoiar esse trabalho.",
  },
};

/* ---------- 04. Soluções ---------- */
export const solucoesPagina = {
  sobretitulo: "Soluções",
  titulo: "Do conhecimento da população à avaliação das ações em saúde.",
  texto:
    "Explore quatro soluções complementares para cadastrar e compreender a população, organizar o trabalho das equipes, analisar indicadores e acompanhar iniciativas educativas.",
  beneficios: {
    titulo: "O que as quatro soluções conectam.",
    cartoes: [
      { titulo: "Informações relacionadas", texto: "Consulte registros da população e atividades sem perder de vista o contexto de cada acompanhamento.", icone: "layers" },
      { titulo: "Trabalho em campo", texto: "Registre atividades no dispositivo móvel durante a atuação no território.", icone: "smartphone" },
      { titulo: "Rotinas organizadas", texto: "Utilize agendas, roteirização e recursos de automação para apoiar os processos operacionais previstos.", icone: "repeat" },
      { titulo: "Visão territorial", texto: "Acompanhe a distribuição das necessidades registradas, a localização dos domicílios e a cobertura das ações.", icone: "map" },
      { titulo: "Avaliação da gestão", texto: "Consulte indicadores, filtros, mapas e relatórios para fundamentar o planejamento.", icone: "chart" },
      { titulo: "Histórico de acompanhamento", texto: "Consulte o que foi registrado, as orientações prestadas e os retornos planejados.", icone: "history" },
    ],
  },
  perguntas: {
    titulo: "Perguntas frequentes",
    itens: [
      { p: "O que é o univerSUS?", r: "É uma plataforma de gestão e inteligência em saúde que reúne recursos de gestão populacional e territorial, atividades em campo, indicadores e educação em saúde." },
      { p: "Quem pode utilizar a plataforma?", r: "Instituições que desenvolvem atividades de gestão e acompanhamento populacional em saúde podem conhecer suas capacidades. A aderência ao perfil e aos processos de cada instituição deve ser avaliada durante a conversa com a equipe." },
      { p: "A plataforma possui recursos para visitas domiciliares?", r: "Sim. A plataforma contempla planejamento de agendas, roteirização, registro móvel de visitas, orientações, encaminhamentos, replanejamento e retornos." },
      { p: "É possível acompanhar informações por território?", r: "Sim. Os recursos de localização, microáreas, mapas e indicadores permitem analisar a cobertura e as necessidades registradas da população acompanhada." },
      { p: "A plataforma substitui a avaliação dos profissionais de saúde?", r: "Não. A plataforma organiza informações e apoia as atividades previstas. A avaliação dos dados, as decisões e as providências de saúde permanecem com os profissionais e gestores responsáveis." },
      { p: "O univerSUS integra sistemas externos?", r: "As integrações específicas, seu escopo e as condições técnicas devem ser confirmados com a equipe responsável." },
      { p: "Como conhecer os recursos para minha instituição?", r: "Quando o canal de demonstração estiver disponível, informe o perfil de sua instituição e os recursos que deseja conhecer para orientar a conversa e a apresentação da plataforma." },
    ],
  },
  encerramento: {
    titulo: "Qual solução faz sentido para o trabalho da sua instituição?",
    texto:
      "Conte quais informações, atividades ou indicadores sua equipe precisa acompanhar. Conheça as capacidades correspondentes em uma demonstração orientada ao seu contexto.",
  },
};

export const outrasSolucoesTitulo = "Explore as soluções complementares.";

export const solucoes = [
  {
    slug: "gestao-populacional",
    nome: "Gestão populacional e territorial",
    icone: "users",
    resumo: "Relacione pessoas, famílias, moradias e territórios para conhecer as necessidades registradas.",
    marcadores: ["Famílias", "Domicílios", "Vulnerabilidades"],
    tituloDetalhe: "Conheça as pessoas e as condições em que vivem.",
    descricao:
      "Relacione cidadãos às suas famílias, domicílios e equipes de referência. Consulte informações sociais, ambientais e sanitárias para compreender as necessidades registradas e orientar o planejamento territorial.",
    capacidades: [
      "Cadastro de cidadãos e histórico de acompanhamento",
      "Composição familiar, renda e vulnerabilidade social",
      "Cadastro de moradias e condições sanitárias",
      "Geolocalização de domicílios e microáreas",
      "Cadastro de profissionais e instituições parceiras",
      "Informações relacionadas à população acompanhada",
    ],
    recursos: {
      titulo: "O que sua equipe pode conhecer e acompanhar.",
      beneficio: "Informações relacionadas ajudam a compreender as necessidades da população em seu contexto familiar e territorial.",
      itens: [
        ["Cidadãos", "Cadastro, identificação, vínculos e histórico de acompanhamento."],
        ["Famílias", "Composição familiar, renda e classificação de vulnerabilidade registrada."],
        ["Domicílios", "Características da moradia e registros sobre água, esgoto, resíduos e condições sanitárias."],
        ["Território", "Localização dos domicílios e vínculo com as microáreas."],
        ["Equipes e instituições", "Cadastro de profissionais, unidades de referência e instituições parceiras."],
        ["Histórico", "Consulta ao acompanhamento registrado para orientar próximas atividades."],
      ],
      nota: "",
    },
    chamada: {
      titulo: "Veja como conhecer melhor a população acompanhada.",
      texto: "Explore em uma demonstração como os cadastros, vínculos familiares e informações territoriais são organizados na plataforma.",
    },
    seo: {
      titulo: "Gestão populacional e territorial | univerSUS",
      descricao: "Relacione cidadãos, famílias, domicílios e microáreas para compreender necessidades registradas e orientar o planejamento.",
    },
  },
  {
    slug: "atividades-em-campo",
    nome: "Gestão inteligente das atividades em campo",
    icone: "route",
    resumo: "Organize agendas, rotas, visitas, orientações e retornos das equipes.",
    marcadores: ["Agendas", "Rotas", "Acompanhamento"],
    tituloDetalhe: "Planeje visitas. Registre o que acontece no território.",
    descricao:
      "Organize a agenda e as rotas das equipes, registre visitas pelo aplicativo móvel e acompanhe orientações, encaminhamentos e necessidades de retorno.",
    capacidades: [
      "Agendas semanais e visitas por prioridade",
      "Roteirização por localização, tempo e critérios definidos",
      "Registro móvel de visitas com localização e horário",
      "Busca de cidadãos e famílias, inclusive por QR Code",
      "Orientações, encaminhamentos e registros de retorno",
      "Replanejamento de visitas e acompanhamento de cobertura",
    ],
    recursos: {
      titulo: "Do planejamento da visita ao próximo acompanhamento.",
      beneficio: "O histórico das atividades permite saber o que foi realizado, o que ficou pendente e o que precisa ser reavaliado.",
      itens: [
        ["Agenda de visitas", "Organize horários, períodos e tipos de visita, conforme as prioridades definidas."],
        ["Roteirização", "Planeje deslocamentos com critérios de localização, distância, tempo e prioridade."],
        ["Registro móvel", "Registre início, encerramento, localização e informações das visitas; consulte cidadãos e famílias por busca ou QR Code."],
        ["Informações em campo", "Registre condições encontradas, orientações, observações e dados coletados nos formulários previstos."],
        ["Encaminhamentos e retornos", "Documente providências, organize reavaliações e acompanhe os registros de encaminhamento."],
        ["Cobertura e replanejamento", "Consulte visitas realizadas ou pendentes, motivos de não realização e novas agendas."],
      ],
      nota: "As prioridades e providências de saúde devem ser avaliadas pelos profissionais responsáveis. Os registros e alertas não constituem diagnóstico ou decisão clínica automatizada.",
    },
    chamada: {
      titulo: "Acompanhe o percurso de uma visita no univerSUS.",
      texto: "Conheça como a agenda, a roteirização, os registros móveis e os retornos podem apoiar o trabalho da sua equipe.",
    },
    seo: {
      titulo: "Gestão das atividades em campo | univerSUS",
      descricao: "Conheça recursos de agenda, roteirização, registro móvel de visitas, encaminhamentos e acompanhamento territorial.",
    },
  },
  {
    slug: "inteligencia-epidemiologica",
    nome: "Inteligência epidemiológica e gerencial",
    icone: "chart",
    resumo: "Consulte cobertura, indicadores, mapas e alertas para apoiar a avaliação das atividades.",
    marcadores: ["Cobertura", "Indicadores", "Alertas"],
    tituloDetalhe: "Veja onde é preciso direcionar a atenção da equipe.",
    descricao:
      "Consulte indicadores de cobertura, produção das equipes e condições epidemiológicas e territoriais registradas. Identifique situações que merecem avaliação e organize prioridades com apoio de mapas, painéis e alertas.",
    capacidades: [
      "Painéis de coordenação e acompanhamento individual",
      "Indicadores de cobertura por microárea e período",
      "Mapas de vulnerabilidades sociais e sanitárias",
      "Indicadores epidemiológicos e linhas de tendência",
      "Alertas de pendências e não conformidades",
      "Relatórios e exportação para análise institucional",
    ],
    recursos: {
      titulo: "Informações para acompanhar, avaliar e planejar.",
      beneficio: "Gestores e equipes podem consultar diferentes perspectivas sobre a execução das atividades e as necessidades registradas, considerando o contexto e a qualidade dos dados.",
      itens: [
        ["Painel de coordenação", "Acompanhe visitas, encaminhamentos e cobertura por profissional, unidade, período e microárea."],
        ["Painel individual", "Consulte a produção registrada, orientações, histórico de visitas e acompanhamento de famílias."],
        ["Indicadores territoriais", "Visualize distribuição de vulnerabilidades e cobertura em mapas, tabelas e gráficos."],
        ["Indicadores epidemiológicos", "Consulte medidas e tendências disponíveis a partir das informações registradas na plataforma."],
        ["Alertas de gestão", "Identifique registros pendentes, situações de baixa cobertura e não conformidades sinalizadas."],
        ["Relatórios e exportações", "Organize informações para análise e acompanhamento institucional nos formatos disponibilizados."],
      ],
      nota: "A interpretação dos indicadores requer atenção ao período, à população de referência e à cobertura dos registros. Os painéis não substituem fontes oficiais nem avaliação profissional.",
    },
    chamada: {
      titulo: "Explore os indicadores que fazem sentido para sua gestão.",
      texto: "Veja como painéis, filtros, mapas e alertas podem contribuir para acompanhar as necessidades e as atividades registradas no seu território.",
    },
    seo: {
      titulo: "Inteligência epidemiológica e gerencial | univerSUS",
      descricao: "Explore painéis, indicadores, mapas e alertas para apoiar a análise das atividades e necessidades registradas em saúde.",
    },
  },
  {
    slug: "promocao-da-saude",
    nome: "Educação e promoção da saúde",
    icone: "book-open-check",
    resumo: "Planeje iniciativas educativas, registre a participação e avalie as atividades realizadas.",
    marcadores: ["Educação", "Participação", "Avaliação"],
    tituloDetalhe: "Organize ações educativas a partir das necessidades das comunidades.",
    descricao:
      "Planeje atividades por público e território, registre sua realização e acompanhe a participação e as percepções dos participantes. Use essas informações para orientar o planejamento educativo.",
    capacidades: [
      "Planejamento de iniciativas educativas",
      "Organização de públicos, locais e responsáveis",
      "Registro da execução e da participação",
      "Biblioteca de materiais educativos",
      "Avaliações e percepções dos participantes",
      "Indicadores e relatórios das atividades realizadas",
    ],
    recursos: {
      titulo: "Planeje, registre e aprenda com as atividades educativas.",
      beneficio: "Relacione o planejamento às atividades realizadas e às avaliações dos participantes para orientar novas iniciativas junto às comunidades.",
      itens: [
        ["Planejamento educativo", "Cadastre ações por tema, período, local e público-alvo."],
        ["Organização das atividades", "Defina responsáveis, grupos participantes e agendas de execução."],
        ["Registro da realização", "Documente a atividade, a participação e a metodologia utilizada."],
        ["Biblioteca educativa", "Consulte materiais validados pela coordenação e relacione-os às atividades."],
        ["Avaliação dos participantes", "Registre percepções, respostas e necessidades de reforço educativo."],
        ["Indicadores educativos", "Acompanhe participação, aprendizado relatado e relatórios da execução."],
      ],
      nota: "A participação ou o aprendizado relatado não comprova por si só melhoria de desfechos de saúde.",
    },
    chamada: {
      titulo: "Conheça formas de acompanhar as ações educativas da sua instituição.",
      texto: "Explore o planejamento, os registros de execução, os materiais e as avaliações em uma demonstração orientada à sua realidade.",
    },
    seo: {
      titulo: "Educação e promoção da saúde | univerSUS",
      descricao: "Planeje ações educativas, registre sua execução e acompanhe a participação e o aprendizado relatado pelas comunidades.",
    },
  },
];

/* ---------- 05. Segmentos ---------- */
export const segmentosPagina = {
  sobretitulo: "Segmentos de atuação",
  titulo: "Cada instituição tem uma realidade. Cada população tem necessidades próprias.",
  texto:
    "O univerSUS oferece recursos de conhecimento populacional, organização do trabalho em campo e acompanhamento de indicadores para instituições que atuam na prevenção, promoção e gestão da saúde. Explore o perfil que corresponde às suas responsabilidades.",
  seletor: {
    sobretitulo: "Explore por perfil",
    titulo: "O que o univerSUS pode oferecer à sua instituição?",
    instrucao: "Selecione o perfil da sua instituição para conhecer os recursos relacionados.",
    rotulo: "Tipo de instituição",
    opcaoInicial: "Selecione o tipo de instituição",
    vazio: "Escolha um perfil para visualizar as aplicações correspondentes.",
    rotuloRecursos: "Recursos relacionados à sua instituição",
  },
  grade: {
    titulo: "Conheça as aplicações por perfil institucional.",
    nota: "Os perfis representam possibilidades de aplicação, não clientes atuais. A adequação de cada solução deve ser avaliada conforme o contexto institucional.",
  },
  encerramento: {
    titulo: "Converse sobre as necessidades da sua instituição.",
    texto:
      "Apresente sua realidade de atuação, as atividades que deseja acompanhar e os desafios de gestão. Explore com nossa equipe os recursos que podem apoiar esse trabalho.",
  },
};

export const segmentos = [
  {
    id: "secretaria-municipal",
    nome: "Secretarias municipais de saúde",
    tituloDetalhe: "Saiba onde estão as necessidades e as visitas pendentes.",
    descricao: "Relacione as informações das famílias às microáreas, acompanhe a cobertura das visitas e organize prioridades para o planejamento municipal de saúde.",
    marcadores: ["Microáreas", "Cobertura", "Planejamento"],
    capacidades: ["Cadastro territorial da população", "Agenda e roteirização das equipes", "Mapas de cobertura e vulnerabilidades", "Indicadores para planejamento municipal"],
    nota: "",
  },
  {
    id: "secretaria-estadual",
    nome: "Secretarias estaduais de saúde",
    tituloDetalhe: "Compreenda diferenças entre territórios.",
    descricao: "Explore o potencial dos indicadores epidemiológicos e territoriais para subsidiar a análise das necessidades registradas e a organização de ações regionais.",
    marcadores: ["Territórios", "Indicadores", "Planejamento"],
    capacidades: ["Painéis epidemiológicos", "Análise de vulnerabilidades", "Indicadores de acompanhamento", "Relatórios para avaliação institucional"],
    nota: "A adequação à escala estadual e a eventuais integrações depende de avaliação técnica.",
  },
  {
    id: "unidade-rede",
    nome: "Unidades e redes de atenção à saúde",
    tituloDetalhe: "Organize o acompanhamento diário das equipes.",
    descricao: "Consulte os cadastros da população vinculada, planeje visitas, registre encaminhamentos e acompanhe os retornos necessários para dar continuidade ao trabalho das equipes.",
    marcadores: ["Equipes", "Visitas", "Retornos"],
    capacidades: ["Cadastro da população vinculada", "Agenda das atividades", "Registro de orientações e encaminhamentos", "Acompanhamento de visitas e pendências"],
    nota: "",
  },
  {
    id: "organizacao-social",
    nome: "Organizações sociais de saúde",
    tituloDetalhe: "Acompanhe a execução das atividades sob sua responsabilidade.",
    descricao: "Organize registros de atuação, consulte indicadores das equipes e reúna informações que apoiam a avaliação das atividades executadas.",
    marcadores: ["Atividades", "Indicadores", "Relatórios"],
    capacidades: ["Organização de rotinas", "Acompanhamento de produção", "Painéis gerenciais", "Relatórios das atividades registradas"],
    nota: "",
  },
  {
    id: "instituicao-privada",
    nome: "Instituições privadas de saúde",
    tituloDetalhe: "Relacione o acompanhamento à realidade das pessoas atendidas.",
    descricao: "Conheça as características da população acompanhada, organize atividades em campo e reúna registros relevantes para planejar visitas e iniciativas educativas.",
    marcadores: ["População", "Mobilidade", "Histórico"],
    capacidades: ["Gestão dos cadastros", "Planejamento de atividades em campo", "Registro de visitas", "Histórico de acompanhamento"],
    nota: "",
  },
  {
    id: "operadora",
    nome: "Operadoras de planos de saúde",
    tituloDetalhe: "Conheça as necessidades que podem orientar a prevenção.",
    descricao: "Explore as informações da população acompanhada para identificar vulnerabilidades registradas, organizar atividades educativas e avaliar indicadores relacionados às iniciativas de promoção da saúde.",
    marcadores: ["Prevenção", "População", "Indicadores"],
    capacidades: ["Caracterização da população", "Análise de vulnerabilidades registradas", "Planejamento educativo", "Acompanhamento de indicadores"],
    nota: "A adequação à escala, aos processos e às integrações da operadora depende de avaliação técnica.",
  },
];

/* ---------- 11. Contato ---------- */
export const contato = {
  sobretitulo: "Contato",
  titulo: "Vamos conversar sobre os desafios da sua instituição?",
  texto:
    "Conte o que sua equipe precisa conhecer, organizar ou acompanhar. A demonstração do univerSUS pode ser direcionada às soluções de interesse e às responsabilidades da sua instituição.",
  formTitulo: "Solicite uma demonstração orientada às suas necessidades.",
  formIntro: "Informe seu contexto institucional e a área de maior interesse, sem inserir informações de pacientes.",
  /** Publicadas somente quando o canal de envio estiver configurado (app.js as exibe). */
  etapas: [
    { titulo: "Compartilhe seu contexto", texto: "Informe sua instituição, responsabilidades e necessidades.", icone: "message" },
    { titulo: "Converse com nossa equipe", texto: "Esclareça dúvidas sobre funcionalidades e adequação à sua realidade.", icone: "calendar" },
    { titulo: "Conheça a plataforma", texto: "Explore os recursos relacionados ao seu interesse.", icone: "presentation" },
  ],
  notaProtecao:
    "Este formulário é destinado ao relacionamento institucional. Não envie dados de pacientes, prontuários, documentos ou informações de saúde.",
  indisponivel: {
    titulo: "Solicitações temporariamente indisponíveis.",
    texto: "O envio de solicitações ainda não está disponível neste site. Nenhuma informação preenchida será enviada.",
  },
  ajudaMensagem:
    "Descreva suas necessidades de gestão ou dúvidas. Não inclua dados pessoais de pacientes. Limite de 1.500 caracteres.",
  ciencia:
    "Estou ciente de que meus dados serão utilizados para responder à minha solicitação de contato, conforme a Política de Privacidade.",
  sucesso: {
    titulo: "Solicitação recebida.",
    texto: "Obrigado pelo interesse no univerSUS. Nossa equipe utilizará o contato informado para responder à sua solicitação.",
  },
};

export const opcoesSegmentoFormulario = [
  { id: "secretaria-municipal", rotulo: "Secretaria municipal de saúde" },
  { id: "secretaria-estadual", rotulo: "Secretaria estadual de saúde" },
  { id: "unidade-rede", rotulo: "Unidade ou rede de saúde" },
  { id: "organizacao-social", rotulo: "Organização social de saúde" },
  { id: "instituicao-privada", rotulo: "Instituição privada de saúde" },
  { id: "operadora", rotulo: "Operadora de plano de saúde" },
  { id: "outro", rotulo: "Outro segmento" },
];

export const opcoesInteresse = [
  { id: "gestao-populacional", rotulo: "Gestão populacional e territorial" },
  { id: "atividades-em-campo", rotulo: "Gestão inteligente das atividades em campo" },
  { id: "inteligencia-epidemiologica", rotulo: "Inteligência epidemiológica e gerencial" },
  { id: "promocao-da-saude", rotulo: "Educação e promoção da saúde" },
  { id: "plataforma-completa", rotulo: "Plataforma completa" },
];

export const ufs = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];

/* ---------- 01.2 Rodapé ---------- */
export const rodape = {
  convite: "Converse com nossa equipe",
  direitos: "univerSUS. Todos os direitos reservados.",
  desenvolvidoPor: "Desenvolvido por",
  altCode: "CODE Automação e Informática",
};

/** Dados cadastrais conforme "site code.docx". Conferir com o titular antes de publicar. */
export const desenvolvedora = {
  razaoSocial: "Code Automação e Informática LTDA",
  cnpj: "68.158.970/0001-53",
  endereco: "Rua Odilo Costa, 38, Sala D — Centro",
  cidadeUfCep: "Timon — Maranhão | CEP: 65630-335",
};

/* ---------- 12. Metadados ---------- */
export const seo = {
  inicio: { titulo: "univerSUS | Gestão e inteligência em saúde", descricao: "Conheça sua população, organize visitas, acompanhe indicadores e planeje atividades educativas com o univerSUS." },
  sobre: { titulo: "Sobre o univerSUS | Gestão e acompanhamento em saúde", descricao: "Conheça como o univerSUS relaciona informações populacionais, atividades em campo, indicadores e educação em saúde." },
  solucoes: { titulo: "Soluções de gestão em saúde | univerSUS", descricao: "Explore as quatro soluções do univerSUS para o conhecimento populacional, atividades em campo, inteligência epidemiológica e promoção da saúde." },
  segmentos: { titulo: "Segmentos de atuação | univerSUS", descricao: "Explore as aplicações do univerSUS para diferentes perfis de instituições de saúde e conheça os recursos relacionados." },
  contato: { titulo: "Contato e demonstração | univerSUS", descricao: "Conheça os recursos do univerSUS relacionados à realidade e às necessidades da sua instituição de saúde." },
  erro: { titulo: "Página não encontrada | univerSUS", descricao: "O endereço procurado não foi encontrado no site do univerSUS." },
};
