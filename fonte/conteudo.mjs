/**
 * Textos públicos do site UniverSUS.
 * Portados de referencias/universus-site (src/content). Ajuste somente com
 * autorização do responsável. O slogan é recomendação, ainda não homologada.
 * Não inclua estatísticas, clientes, depoimentos ou certificações não autorizados.
 */

export const marca = {
  nome: "UniverSUS",
  slogan: "Inteligência em saúde. Cuidado com as pessoas.",
  categoria: "Plataforma tecnológica integrada de gestão e inteligência em saúde.",
  posicionamento:
    "O UniverSUS é uma plataforma tecnológica integrada de gestão e inteligência em saúde, concebida para conectar pessoas, profissionais, instituições e territórios, ampliar a compreensão das necessidades da população, fortalecer o planejamento das ações em saúde e apoiar decisões fundamentadas em evidências.",
  propostaCentral:
    "O UniverSUS integra pessoas, profissionais, informações e territórios em um ecossistema tecnológico de gestão e inteligência em saúde, proporcionando às instituições melhores condições para compreender as necessidades da população, organizar suas atividades, planejar intervenções e tomar decisões fundamentadas em evidências.",
};

export const ctaDemonstracao = "Solicite uma demonstração";
export const ctaSolucoes = "Conheça nossas soluções";

export const hero = {
  sobretitulo: "Gestão e inteligência em saúde",
  titulo: ["Inteligência em saúde.", "Cuidado com as pessoas."],
  descricao:
    "Conheça melhor sua população, compreenda seu território e fortaleça a gestão em saúde com uma plataforma que integra informações, profissionais, planejamento e ações em um único ecossistema tecnológico.",
  marcadores: ["Gestão integrada", "Inteligência territorial", "Acompanhamento populacional"],
};

export const propostaDeValor = {
  sobretitulo: "Proposta de valor",
  titulo: "Conhecer melhor. Planejar com inteligência. Cuidar das pessoas.",
  descricao:
    "Tecnologia que integra a gestão em saúde, amplia a compreensão dos territórios e fortalece a capacidade das instituições de atender às necessidades da população.",
  pilares: [
    { titulo: "Centralidade nas pessoas", texto: "Conheça as necessidades dos cidadãos, das famílias e das comunidades para orientar as ações em saúde.", icone: "heart-handshake" },
    { titulo: "Inteligência territorial", texto: "Compreenda o território, identifique vulnerabilidades e acompanhe a cobertura das ações em saúde.", icone: "map" },
    { titulo: "Eficiência operacional", texto: "Organize atividades, automatize rotinas e otimize o planejamento das equipes de saúde.", icone: "workflow" },
    { titulo: "Inteligência epidemiológica", texto: "Identifique padrões, acompanhe indicadores e fundamente decisões em evidências.", icone: "activity" },
    { titulo: "Continuidade do acompanhamento", texto: "Integre visitas, orientações, encaminhamentos e reavaliações ao histórico de acompanhamento da população.", icone: "history" },
    { titulo: "Promoção da saúde", texto: "Planeje, execute e avalie ações educativas e comunitárias orientadas às necessidades da população.", icone: "book-open-check" },
  ],
};

export const ecossistema = {
  sobretitulo: "Ecossistema UniverSUS",
  titulo: "Saúde conectada. Inteligência compartilhada.",
  texto:
    "Pessoas, famílias, profissionais, instituições e territórios conectados em um ecossistema tecnológico que integra informações, organiza atividades, fortalece o acompanhamento populacional e amplia a capacidade de planejamento e decisão em saúde.",
  instrucao: "Explore o ecossistema UniverSUS e conheça como suas diferentes dimensões se complementam.",
  visaoGeral: {
    titulo: "Um ecossistema integrado.",
    texto:
      "Cada dimensão contribui para uma compreensão mais abrangente das necessidades da população e das atividades desenvolvidas pelas instituições de saúde.",
  },
  controleRetorno: "Visualizar todo o ecossistema",
  legenda:
    "Selecione uma dimensão para ler sua descrição. Selecionar novamente a mesma dimensão, ou usar o botão “Visualizar todo o ecossistema”, retorna à visão geral.",
  notaConceitual:
    "Representação conceitual das dimensões da plataforma. Não descreve arquitetura técnica, rede ou integrações.",
  dimensoes: [
    { id: "cidadaos", nome: "Cidadãos", descricao: "Informações cadastrais, condições de vulnerabilidade e histórico de acompanhamento.", icone: "user-round" },
    { id: "familias", nome: "Famílias", descricao: "Composição familiar, vínculos, condições socioeconômicas e necessidades de acompanhamento.", icone: "users" },
    { id: "domicilios", nome: "Domicílios", descricao: "Localização, condições habitacionais, ambientais e sanitárias.", icone: "house" },
    { id: "profissionais", nome: "Profissionais", descricao: "Planejamento, roteirização, registros de visitas, orientações e encaminhamentos.", icone: "stethoscope" },
    { id: "instituicoes", nome: "Instituições", descricao: "Organização das equipes, unidades de saúde e instituições parceiras.", icone: "building-2" },
    { id: "territorios", nome: "Territórios", descricao: "Cobertura territorial, microáreas, distribuição de vulnerabilidades e prioridades.", icone: "map-pinned" },
    { id: "indicadores", nome: "Indicadores", descricao: "Indicadores epidemiológicos, operacionais e territoriais para apoiar decisões.", icone: "chart" },
    { id: "promocao-da-saude", nome: "Promoção da saúde", descricao: "Planejamento, execução e avaliação de atividades educativas e comunitárias.", icone: "heart-handshake" },
  ],
  agrupamentos: [
    { titulo: "Cidadãos e famílias", texto: "Conheça as necessidades da população e acompanhe suas condições de saúde e vulnerabilidades." },
    { titulo: "Domicílios e territórios", texto: "Compreenda as condições habitacionais, sanitárias e ambientais que influenciam a saúde das comunidades." },
    { titulo: "Profissionais e instituições", texto: "Integre equipes, organize atividades e fortaleça a continuidade do acompanhamento populacional." },
    { titulo: "Inteligência e indicadores", texto: "Transforme informações em conhecimento estratégico para identificar prioridades, planejar ações e fundamentar decisões." },
    { titulo: "Educação e promoção da saúde", texto: "Planeje, acompanhe e avalie iniciativas educativas orientadas às necessidades das comunidades." },
  ],
  fluxo: {
    titulo: "Um ciclo contínuo de planejamento, acompanhamento e avaliação",
    descricao:
      "As etapas se retroalimentam: as decisões orientam um novo ciclo de conhecimento da população. Cada etapa depende da atuação e da avaliação dos profissionais; nenhuma decisão é automatizada.",
    etapas: [
      { titulo: "Conhecimento da população", detalhe: "Cadastros e coleta" },
      { titulo: "Compreensão territorial", detalhe: "Geolocalização, cobertura e vulnerabilidades" },
      { titulo: "Planejamento integrado", detalhe: "Prioridades, agendas e roteirização" },
      { titulo: "Atuação profissional", detalhe: "Visitas, orientações e encaminhamentos" },
      { titulo: "Inteligência institucional", detalhe: "Indicadores, monitoramento e avaliação" },
      { titulo: "Decisões fundamentadas", detalhe: "Planejamento e aprimoramento das ações" },
    ],
  },
  encerramento: {
    titulo: "Informação integrada. Conhecimento estratégico. Cuidado contínuo.",
    texto:
      "Uma plataforma que fortalece a capacidade das instituições de compreender a realidade da população, organizar suas atividades e planejar ações em saúde.",
  },
};

export const solucoesSecao = {
  sobretitulo: "Nossas soluções",
  titulo: "Inteligência integrada para os desafios da saúde.",
  descricao:
    "Conheça sua população, organize suas equipes, compreenda seu território e fortaleça suas decisões com soluções tecnológicas que integram diferentes dimensões da gestão em saúde.",
  beneficiosTransversais: [
    { titulo: "Integração", texto: "Informações e atividades conectadas em uma estrutura coerente de gestão.", icone: "layers" },
    { titulo: "Mobilidade", texto: "Recursos digitais para acompanhar as atividades desenvolvidas em campo.", icone: "smartphone" },
    { titulo: "Automação", texto: "Organização de rotinas e redução de esforços operacionais repetitivos.", icone: "repeat" },
    { titulo: "Inteligência territorial", texto: "Conhecimento das características e necessidades da população no território.", icone: "map" },
    { titulo: "Inteligência analítica", texto: "Indicadores e informações consolidadas para apoiar decisões.", icone: "chart" },
    { titulo: "Continuidade", texto: "Histórico integrado de atividades, orientações e encaminhamentos.", icone: "history" },
  ],
  encerramento: {
    titulo: "Soluções integradas. Gestão inteligente. Pessoas no centro.",
    texto:
      "Conheça como as capacidades do UniverSUS podem atender às necessidades da sua instituição e fortalecer suas atividades em saúde.",
  },
};

export const solucoes = [
  {
    slug: "gestao-populacional",
    nome: "Gestão populacional e territorial",
    icone: "users",
    resumo: "Conheça as pessoas, suas famílias, seus domicílios e as condições que influenciam sua saúde.",
    marcadores: ["Cadastro integrado", "Vulnerabilidades", "Território"],
    tituloDetalhe: "Conheça a população que sua instituição acompanha.",
    descricao:
      "Integre informações sobre cidadãos, famílias, domicílios, profissionais e instituições para compreender as condições sociais, ambientais e sanitárias que influenciam a saúde da população.",
    capacidades: [
      "Cadastro integrado de cidadãos e famílias",
      "Caracterização socioeconômica e habitacional",
      "Identificação de vulnerabilidades",
      "Geolocalização de domicílios",
      "Cadastro de profissionais e instituições",
      "Histórico de acompanhamento",
    ],
    valor: "Conhecimento populacional para orientar prioridades e planejar ações.",
    seoDescricao:
      "Cadastro integrado de cidadãos, famílias e domicílios, caracterização socioeconômica e identificação de vulnerabilidades para orientar o planejamento em saúde.",
  },
  {
    slug: "atividades-em-campo",
    nome: "Gestão inteligente das atividades em campo",
    icone: "route",
    resumo:
      "Organize visitas, otimize deslocamentos, acompanhe prioridades e fortaleça a continuidade das atividades das equipes de saúde.",
    marcadores: ["Planejamento", "Mobilidade", "Acompanhamento"],
    tituloDetalhe: "Mais organização para quem atua no território.",
    descricao:
      "Planeje atividades, organize agendas, otimize rotas e acompanhe visitas domiciliares em um ambiente tecnológico integrado, fortalecendo a continuidade do acompanhamento populacional.",
    capacidades: [
      "Planejamento e roteirização de visitas",
      "Registro de atividades em dispositivos móveis",
      "Geolocalização das visitas",
      "Acompanhamento de prioridades",
      "Registro de orientações e encaminhamentos",
      "Replanejamento e reavaliação",
    ],
    valor: "Organização operacional, mobilidade e continuidade do acompanhamento.",
    seoDescricao:
      "Planejamento e roteirização de visitas domiciliares, registro de atividades em dispositivos móveis e acompanhamento de prioridades das equipes de saúde.",
  },
  {
    slug: "inteligencia-epidemiologica",
    nome: "Inteligência epidemiológica e gerencial",
    icone: "chart",
    resumo:
      "Transforme informações em conhecimento estratégico para identificar vulnerabilidades, acompanhar indicadores e fundamentar decisões.",
    marcadores: ["Indicadores", "Evidências", "Inteligência"],
    tituloDetalhe: "Informação estratégica para decisões fundamentadas.",
    descricao:
      "Compreenda a distribuição territorial das necessidades de saúde, acompanhe as atividades das equipes e identifique situações que demandam atenção por meio de indicadores e painéis analíticos.",
    capacidades: [
      "Painéis gerenciais e epidemiológicos",
      "Indicadores de cobertura territorial",
      "Mapas de vulnerabilidades",
      "Acompanhamento das equipes",
      "Alertas e não conformidades",
      "Relatórios e exportação de informações",
    ],
    valor: "Visibilidade gerencial e conhecimento estratégico para a tomada de decisão.",
    seoDescricao:
      "Painéis gerenciais e epidemiológicos, indicadores de cobertura territorial e mapas de vulnerabilidades para apoiar decisões fundamentadas em evidências.",
  },
  {
    slug: "promocao-da-saude",
    nome: "Educação e promoção da saúde",
    icone: "book-open-check",
    resumo:
      "Planeje, desenvolva e acompanhe ações educativas orientadas às necessidades das pessoas e das comunidades.",
    marcadores: ["Prevenção", "Educação", "Participação"],
    tituloDetalhe: "Conhecimento que fortalece o cuidado.",
    descricao:
      "Organize iniciativas educativas, acompanhe sua execução e avalie a participação das comunidades, integrando as atividades de promoção da saúde ao planejamento institucional.",
    capacidades: [
      "Planejamento de atividades educativas",
      "Organização de públicos e responsáveis",
      "Registro da execução das atividades",
      "Biblioteca de materiais educativos",
      "Avaliação das atividades",
      "Indicadores de participação e aprendizado",
    ],
    valor: "Planejamento e acompanhamento das iniciativas de educação e promoção da saúde.",
    seoDescricao:
      "Planejamento, registro e avaliação de ações educativas e comunitárias, com biblioteca de materiais e indicadores de participação.",
  },
];

export const segmentosSecao = {
  sobretitulo: "Segmentos de atuação",
  titulo: "Diferentes realidades. Um compromisso com a saúde.",
  descricao:
    "O UniverSUS conecta tecnologia, conhecimento e gestão para atender às necessidades de instituições públicas e privadas que trabalham pelo acompanhamento, pela prevenção e pela promoção da saúde da população.",
  aviso: "Perfis institucionais com os quais a plataforma pode contribuir. Não representam clientes atuais.",
  seletor: {
    rotulo: "Tipo de instituição",
    opcaoInicial: "Selecione um tipo de instituição",
    instrucao: "Escolha um tipo de instituição para ver as capacidades relacionadas.",
    rotuloCapacidades: "Capacidades relacionadas",
    notaValidacao:
      "Aderência, escala e integrações para este tipo de instituição dependem de avaliação técnica específica, realizada durante a conversa com nossa equipe.",
  },
  encerramento: {
    titulo: "Sua instituição tem desafios próprios. Conheça as possibilidades do UniverSUS.",
    texto:
      "Converse com nossa equipe e descubra como a gestão integrada, a inteligência territorial e o acompanhamento populacional podem contribuir para as necessidades da sua instituição.",
  },
};

export const segmentos = [
  {
    id: "secretaria-municipal",
    nome: "Secretarias municipais de saúde",
    beneficio: "Conheça as necessidades da população, acompanhe a cobertura territorial e fortaleça o planejamento das ações municipais de saúde.",
    descritores: ["Território", "Planejamento", "Políticas públicas"],
    tituloDetalhe: "Inteligência para a gestão municipal da saúde.",
    capacidades: ["Conhecimento da população e do território", "Planejamento de visitas domiciliares", "Monitoramento de cobertura", "Indicadores para apoiar políticas públicas"],
    requerValidacao: false,
  },
  {
    id: "secretaria-estadual",
    nome: "Secretarias estaduais de saúde",
    beneficio: "Amplie a compreensão das realidades territoriais e utilize informações epidemiológicas para apoiar o planejamento estratégico em saúde.",
    descritores: ["Monitoramento", "Epidemiologia", "Estratégia"],
    tituloDetalhe: "Conhecimento territorial para o planejamento estratégico.",
    capacidades: ["Informações epidemiológicas", "Análise territorial de vulnerabilidades", "Indicadores de acompanhamento", "Subsídios para decisões institucionais"],
    requerValidacao: true,
  },
  {
    id: "unidade-rede",
    nome: "Unidades e redes de atenção à saúde",
    beneficio: "Organize as atividades das equipes, acompanhe prioridades e fortaleça a continuidade do acompanhamento populacional.",
    descritores: ["Equipes", "Integração", "Continuidade"],
    tituloDetalhe: "Equipes conectadas e acompanhamento organizado.",
    capacidades: ["Cadastro integrado", "Planejamento de atividades", "Registro de visitas e encaminhamentos", "Monitoramento de atividades realizadas"],
    requerValidacao: false,
  },
  {
    id: "organizacao-social",
    nome: "Organizações sociais de saúde",
    beneficio: "Integre atividades, acompanhe indicadores e fortaleça a capacidade de planejamento e gestão institucional.",
    descritores: ["Eficiência", "Indicadores", "Gestão"],
    tituloDetalhe: "Inteligência e organização para a gestão institucional.",
    capacidades: ["Processos operacionais", "Acompanhamento de equipes", "Indicadores gerenciais", "Relatórios"],
    requerValidacao: false,
  },
  {
    id: "instituicao-privada",
    nome: "Instituições privadas de saúde",
    beneficio: "Conheça a população acompanhada, organize as atividades em campo e integre informações relevantes para o planejamento do cuidado.",
    descritores: ["Acompanhamento", "Mobilidade", "Organização"],
    tituloDetalhe: "Conheça melhor a população que sua instituição acompanha.",
    capacidades: ["Gestão populacional", "Planejamento em campo", "Registros integrados", "Histórico de acompanhamento"],
    requerValidacao: false,
  },
  {
    id: "operadora",
    nome: "Operadoras de planos de saúde",
    beneficio: "Identifique vulnerabilidades, acompanhe as necessidades da população e planeje iniciativas de prevenção e promoção da saúde.",
    descritores: ["Prevenção", "Inteligência", "Gestão populacional"],
    tituloDetalhe: "Informação estratégica para ações preventivas.",
    capacidades: ["Caracterização da população", "Identificação de vulnerabilidades", "Planejamento educativo", "Acompanhamento de indicadores"],
    requerValidacao: true,
  },
];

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
  { id: "atividades-em-campo", rotulo: "Gestão das atividades em campo" },
  { id: "inteligencia-epidemiologica", rotulo: "Inteligência epidemiológica e gerencial" },
  { id: "promocao-da-saude", rotulo: "Educação e promoção da saúde" },
  { id: "plataforma-completa", rotulo: "Plataforma completa" },
];

export const ufs = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];

export const relacionamento = {
  sobretitulo: "Vamos conversar.",
  titulo: "Inteligência em saúde para as necessidades da sua instituição.",
  texto:
    "Conheça como o UniverSUS pode fortalecer a gestão, ampliar o conhecimento sobre a população e organizar as atividades das suas equipes. Converse com nossa equipe, compartilhe seus desafios e explore as possibilidades da plataforma.",
  bannerAlternativo: {
    titulo: "Sua instituição. Seus desafios. Novas possibilidades.",
    texto:
      "Conheça como a inteligência tecnológica do UniverSUS pode contribuir para a gestão em saúde e para o acompanhamento das pessoas e dos territórios.",
  },
};

export const rodape = {
  descricao: "Plataforma tecnológica integrada de gestão e inteligência em saúde.",
  direitos: "© UniverSUS. Todos os direitos reservados.",
  desenvolvidoPor: "Desenvolvido por",
  altCode: "Code Automação e Informática",
};

/** Dados cadastrais conforme "site code.docx". Conferir em cadastro externo antes de publicar. */
export const desenvolvedora = {
  razaoSocial: "Code Automação e Informática LTDA",
  cnpj: "68.158.970/0001-53",
  endereco: "Rua Odilo Costa, 38, Sala D — Centro",
  cidadeUfCep: "Timon — Maranhão | CEP: 65630-335",
};

export const seo = {
  sufixo: "UniverSUS",
  tituloPadrao: "UniverSUS | Plataforma de Gestão e Inteligência em Saúde",
  descricaoPadrao:
    "Conheça o UniverSUS, plataforma integrada de gestão em saúde, inteligência territorial e epidemiológica, acompanhamento populacional e organização das equipes de saúde.",
};
