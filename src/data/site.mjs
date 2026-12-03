// Dados do site: contato, cidades, serviços e FAQs. Conteúdo extraído do site antigo (tiagoalonso.com.br).

export const SITE = {
  name: 'Tiago Alonso',
  brand: 'Tiago Alonso Arquiteto',
  url: 'https://www.tiagoalonso.com.br',
  cau: 'A280396-8',
  email: 'tiagoalonso@hotmail.com',
  phoneDisplay: '(73) 98801-5572',
  phoneIntl: '5573988015572',
  instagram: 'arquitetura_humanizada',
  address: { street: 'Avenida dos Navegantes, 538', district: 'Centro', city: 'Porto Seguro', state: 'BA', zip: '45810-000' },
  googleReviews: 'https://www.google.com/maps/search/?api=1&query=Tiago+Alonso+Arquiteto+Porto+Seguro',
  geo: { lat: -16.4435, lng: -39.0643 },
};

export const wa = (msg = 'Olá, Tiago! Vi seu site e gostaria de conversar sobre um projeto.') =>
  `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(msg)}`;

export const NAV = [
  { href: '/portfolio/', label: 'Projetos' },
  { href: '/quem-sou/', label: 'Quem sou' },
  { href: '/consultoria-porto-seguro/', label: 'Consultoria' },
  { href: '/blog/', label: 'Blog' },
];

// Cidades com página própria e fotos de projeto
export const CITIES_MAIN = [
  { slug: 'porto-seguro', name: 'Porto Seguro', cover: 'ps-01' },
  { slug: 'santa-cruz-cabralia', name: 'Santa Cruz Cabrália', cover: 'scc-03' },
  { slug: 'trancoso', name: 'Trancoso', cover: 'tr-01' },
  { slug: 'arraial-d-ajuda', name: 'Arraial d’Ajuda', cover: 'ar-01' },
];

// Cidades atendidas à distância (páginas curtas, mesmas URLs do site antigo)
export const CITIES_REMOTE = [
  { slug: 'vitoria-da-conquista', name: 'Vitória da Conquista', uf: 'BA', area: 'Vitória da Conquista' },
  { slug: 'barreiras', name: 'Barreiras', uf: 'BA', area: 'Barreiras' },
  { slug: 'luis-eduardo-magalhaes', name: 'Luís Eduardo Magalhães', uf: 'BA', area: 'Luís Eduardo Magalhães' },
  { slug: 'brasilia', name: 'Brasília', uf: 'DF', area: 'Brasília e no Distrito Federal' },
  { slug: 'salvador', name: 'Salvador', uf: 'BA', area: 'Salvador' },
  { slug: 'teixeira-de-freitas', name: 'Teixeira de Freitas', uf: 'BA', area: 'Teixeira de Freitas' },
  { slug: 'linhares', name: 'Linhares', uf: 'ES', area: 'Linhares' },
];

export const PROCESS = [
  { n: '01', title: 'Primeira conversa', text: 'Terreno, orçamento e o jeito de viver.' },
  { n: '02', title: 'Estudo preliminar', text: 'Croquis, layout e imagens 3D.' },
  { n: '03', title: 'Projeto legal', text: 'Aprovação na prefeitura e condomínio.' },
  { n: '04', title: 'Projeto executivo', text: 'Detalhamento em BIM para a obra.' },
];

export const DIFFERENCES = [
  { title: 'Feito para o clima daqui', text: 'Ventilação cruzada, sombra e beirais. Menos ar-condicionado, mais casa.' },
  { title: 'Projeto completo', text: 'Do estudo ao executivo em BIM, com imagens realistas e especificação.' },
  { title: 'Ética de verdade', text: 'Zero reserva técnica. Os descontos vão para o seu bolso.' },
];

export const VALUES = [
  { word: 'Humanismo', text: 'Pessoas no centro de cada traço.' },
  { word: 'Natureza', text: 'Ambientes que respiram e se abrem ao exterior.' },
  { word: 'Simplicidade', text: 'Menos ruído visual, mais clareza.' },
];

export const FAQ_PS = [
  ['Vale a pena contratar um arquiteto para construir em Porto Seguro?', 'Sim. O litoral tem calor constante, maresia e muita chuva em certas épocas, e um projeto pensado para isso (ventilação cruzada, sombra, beirais e materiais certos) evita gastos com reformas e ar-condicionado. Além disso, o arquiteto cuida do projeto legal para a prefeitura e do detalhamento que o construtor precisa.'],
  ['Onde fica o escritório e quais regiões você atende?', 'O escritório fica na Avenida dos Navegantes, 538, no Centro de Porto Seguro. Atendo toda a Costa do Descobrimento: Porto Seguro, Arraial d’Ajuda, Trancoso, Caraíva, Santa Cruz Cabrália, Coroa Vermelha, Santo André e Guaiú.'],
  ['O que está incluído no projeto?', 'Do estudo inicial ao acompanhamento da obra: estudo preliminar, projeto legal para aprovação, projeto executivo detalhado em BIM, imagens realistas, especificação de materiais e, se o cliente quiser, supervisão da obra.'],
  ['Você recebe comissão das lojas (reserva técnica)?', 'Não. Sou totalmente contra a reserva técnica: não recebo RT, comissão nem qualquer vantagem de lojas e fornecedores, conforme o Código de Ética do CAU. Defendo o cliente nas escolhas, e os descontos que consigo vão direto para ele.'],
  ['Atende quem mora em outra cidade?', 'Sim. Muitos clientes moram fora e acompanham o projeto por reuniões online; a obra é acompanhada no local.'],
];

export const FAQ_TRANCOSO = [
  ['Trancoso segue a legislação de Porto Seguro?', 'Sim. Trancoso é distrito de Porto Seguro, e o projeto segue a legislação urbanística do município. Em condomínios, também valem as regras do condomínio.'],
  ['Atende casas em condomínios de Trancoso?', 'Sim. O projeto já nasce de acordo com o regulamento do condomínio e a legislação do município.'],
  ['Consigo acompanhar o projeto morando em outra cidade?', 'Sim. Faço reuniões on-line, envio imagens realistas e o modelo 3D, e acompanho a obra na região.'],
  ['Quanto tempo leva o projeto?', 'Depende do tamanho da casa e das etapas contratadas. O prazo fica definido na proposta, antes de começar.'],
  ['Recebe comissão das lojas indicadas?', 'Não. Sou totalmente contra a reserva técnica, e os descontos que consigo vão para o cliente.'],
];

// Páginas por cidade
export const CITY_PAGES = {
  'porto-seguro': {
    title: 'Arquitetos em Porto Seguro | Arquiteto Nota 5,0 | Tiago Alonso',
    description: 'Arquiteto em Porto Seguro (BA): casas, reformas e interiores com projeto legal e executivo em BIM. Nota 5,0 no Google. Sem reserva técnica. Tiago Alonso, CAU A280396-8.',
    h1: 'Arquiteto em Porto Seguro',
    tagline: 'Casas pensadas para o calor, a maresia e a vida ao ar livre.',
    gallery: ['ps-01', 'ps-02', 'ps-03', 'ps-04', 'ps-05', 'ps-06', 'ps-07', 'ps-08', 'ps-09', 'ps-10'],
    services: [
      ['Projetos residenciais', 'Casas de temporada e residências fixas, com conforto térmico e luz natural.'],
      ['Reformas e ampliações', 'Imóveis existentes em toda a região.'],
      ['Interiores', 'Marcenaria e ambientes complementares à obra.'],
      ['Consultoria', 'Do terreno à obra, com leitura técnica.'],
    ],
    style: 'Estilo contemporâneo sofisticado, com volumetria geométrica limpa, grandes vãos, balanços estruturais e pavimento superior em “caixa flutuante”. Paleta neutra e vidro ampliam a leveza e a transparência.',
    about: [
      'Sou Tiago Alonso, arquiteto atuante em Porto Seguro e em toda a Costa do Descobrimento. Meu escritório desenvolve projetos residenciais que unem conforto, identidade e conexão com a paisagem única desse litoral, do Centro Histórico aos condomínios à beira-mar.',
      'Projetar em Porto Seguro exige sensibilidade ao calor constante, à proximidade do mar, à vegetação nativa e ao ritmo mais suave de quem escolhe viver ou passar temporadas por aqui. Meus projetos priorizam ventilação natural e sombreamento, integração entre áreas internas e externas, materiais regionais e sustentáveis e iluminação natural abundante.',
      'Trabalhar com um arquiteto que conhece a região significa evitar projetos genéricos num clima e num terreno que exigem soluções específicas. Conheço a legislação municipal e as particularidades de construir perto da faixa de praia ou em terrenos com vegetação preservada.',
    ],
    faq: FAQ_PS,
  },
  'santa-cruz-cabralia': {
    title: 'Arquiteto em Santa Cruz Cabrália, Santo André e Coroa Vermelha | Tiago Alonso',
    description: 'Arquiteto em Santa Cruz Cabrália, Santo André, Guaiú e Coroa Vermelha: arquitetura humanizada, sustentável e ética. Tiago Alonso, CAU A280396-8.',
    h1: 'Arquiteto em Santa Cruz Cabrália',
    tagline: 'Sustentabilidade e design exclusivo, onde a história e a natureza se encontram.',
    gallery: ['scc-01', 'scc-02', 'scc-03', 'scc-04', 'scc-05', 'scc-06'],
    services: [
      ['Casas de praia', 'Santo André, Guaiú, Santo Antônio e arredores.'],
      ['Condomínios', 'Projeto de acordo com o regulamento do loteamento.'],
      ['Projetos públicos', 'Pórtico da Tarifa dos Pescadores, doado à Prefeitura.'],
    ],
    style: 'Em Santa Cruz Cabrália, a arquitetura humanizada se traduz em respeito à paisagem e à cultura local: projetos que dialogam com o clima e a luz da Bahia, com materiais orgânicos que promovem bem-estar e conexão com o entorno.',
    about: [
      'Santo André, Guaiú, Santo Antônio: um litoral de charme raro. Projeto casas que respiram a paisagem, com telhados cerâmicos, madeira aparente, varandas generosas e jardins tropicais.',
      'O pórtico da Tarifa dos Pescadores foi projeto doado à Prefeitura Municipal, conforme menção na responsabilidade técnica.',
    ],
    links: [['Portal Santo André', 'https://santoandre-bahia.com']],
    faq: [],
  },
  'trancoso': {
    title: 'Arquitetos em Trancoso | Casas de Praia, Nota 5,0 | Tiago Alonso',
    description: 'Arquiteto em Trancoso, Arraial d’Ajuda e Caraíva: casas de praia com alma rústica e conforto de alto padrão. Projeto à distância e obra acompanhada.',
    h1: 'Arquiteto em Trancoso',
    tagline: 'Casas de praia com alma rústica e conforto de alto padrão.',
    gallery: ['tr-01', 'tr-02', 'tr-03', 'ps-14', 'ps-15'],
    services: [
      ['Casas de praia e temporada', 'Do primeiro traço à obra.'],
      ['Reformas e ampliações', 'Respeitando o que já existe.'],
      ['Casas em condomínios', 'Projeto alinhado ao regulamento.'],
      ['Interiores e marcenaria', 'Ambientes que continuam a casa.'],
      ['Projeto legal', 'Aprovação na Prefeitura de Porto Seguro.'],
      ['Executivo e obra', 'Detalhamento e acompanhamento.'],
    ],
    about: [
      'Muita gente que constrói em Trancoso mora em outra cidade ou fora do Brasil. O projeto é conduzido à distância, com reuniões on-line, imagens realistas e modelo 3D de cada etapa, e eu acompanho a obra aqui na região. O escritório fica em Porto Seguro, na mesma região de Trancoso.',
    ],
    faq: FAQ_TRANCOSO,
  },
  'arraial-d-ajuda': {
    title: 'Arquiteto em Arraial d’Ajuda (BA) | Tiago Alonso',
    description: 'Arquiteto em Arraial d’Ajuda: arquitetura que acolhe a essência do lugar. Projetos residenciais autorais e éticos. Tiago Alonso, CAU A280396-8.',
    h1: 'Arquiteto em Arraial d’Ajuda',
    tagline: 'Uma arquitetura que não agride: abraça a natureza e quem vive nela.',
    gallery: ['ar-01', 'ar-02', 'ps-13', 'scc-04'],
    services: [],
    quotes: [
      'O projeto em Arraial captou exatamente a alma do lugar. Uma arquitetura que não agride, mas abraça a natureza e quem vive nela.',
      'Trabalhar com o Tiago foi uma experiência transformadora. Nossa casa se tornou um refúgio de luz e silêncio, perfeitamente integrado ao clima da Bahia.',
    ],
    about: [
      'Somente na segunda metade do século XX, com a onda de viajantes e hippies que desciam a costa brasileira, Arraial d’Ajuda foi redescoberto. A antiga vila de pescadores guardou muito do seu caráter: a pracinha da igreja, as ruas calçadas com pedras, a ladeira que desce até o mar e festas como a de Nossa Senhora d’Ajuda.',
      'Minha arquitetura respeita cada ponto desse lugar. O olhar dos antigos, cheio de sabedoria, preservou muito. Cabe a cada um de nós o respeito ao entorno antes de projetar.',
    ],
    faq: [],
  },
};

export const REMOTE_TEXT = (c) => ({
  title: `Arquitetos em ${c.name} (${c.uf}) | Arquiteto Tiago Alonso`,
  description: `Arquiteto para clientes de ${c.name}: arquitetura autoral e exclusiva, projeto legal e executivo em BIM, reuniões online e obra acompanhada. Tiago Alonso, CAU A280396-8.`,
  intro: `Meu escritório fica em Porto Seguro, mas atendo clientes de ${c.name} com uma arquitetura autoral que busca exclusividade: cada casa pensada só para quem vai viver nela.`,
  body: `Não trabalho com projeto de catálogo. Cada casa nasce do terreno, da luz, do vento e do jeito de viver de cada família, com detalhes que não se repetem em outra obra. É essa exclusividade que leva clientes de ${c.name} a me procurar, seja para a casa de praia em Porto Seguro, Trancoso, Arraial d’Ajuda ou Santo André, seja para construir em ${c.area}. Sou arquiteto (CAU ${SITE.cau}) e você acompanha cada etapa por reuniões online, com a obra acompanhada de perto.`,
  remote: `Começamos com uma conversa pelo WhatsApp ou por videochamada. Depois analiso o terreno e as regras do condomínio e da prefeitura, apresento o estudo com imagens 3D realistas e desenvolvo o projeto legal e executivo em BIM, com detalhamento completo. Na obra, acompanho no local e envio relatórios com fotos e vídeos. Também projeto casas e reformas em ${c.area}, com reuniões online e visitas programadas.`,
});

// Projetos documentados no portfólio antigo
export const PROJECTS = [
  { key: 'casa-sg', name: 'Casa SG', place: 'Porto Seguro', city: 'porto-seguro', text: 'Residência contemporânea em dois pavimentos. Fachada em pedra, madeira e grandes aberturas de vidro; lazer e piscina voltados ao jardim. Por dentro, ambientes integrados, cozinha com ilha, escada escultural, suítes e home office com marcenaria sob medida.' },
  { key: 'casa-vr', name: 'Casa VR', place: 'Marina Santo André · Santa Cruz Cabrália', city: 'santa-cruz-cabralia', text: 'Casa térrea com forro de madeira aparente acompanhando a inclinação do telhado, pé-direito alto e luz natural em todos os ambientes. Sala, jantar e cozinha integrados se abrem para um pátio com jardim tropical.' },
  { key: 'casa-gm', name: 'Casa GM', place: 'Santo André · Santa Cruz Cabrália', city: 'santa-cruz-cabralia', text: 'Casa de praia térrea pensada para viver ao ar livre: telhado cerâmico com madeira aparente, varandas generosas, pergolado e piscina em pedra hijau verde que conduz o olhar até o jardim tropical. Conforto térmico sem depender do ar-condicionado.' },
];

// Galeria completa para a página de projetos (filtro por tipo)
const casas = ['casa-sg','ps-01','casa-gm','ps-04','tr-01','ps-02','casa-vr','scc-03','ps-06','ar-01','ps-05','tr-02','ps-09','scc-02','ps-14','ps-07','ar-02','scc-05','ps-08','ps-15','ps-13','scc-04','ps-10','ps-03','ps-16','ps-17','ps-12b','ps-12c','ps-12d','ps-12e','fazenda-lago','fazenda-escada'];
const interiores = ['int-quarto','int-escritorio','int-adega','int-suite','tr-03'];
export const GALLERY = [...casas.map((k) => [k, 'casas']), ...interiores.map((k) => [k, 'interiores'])];

export const FILTERS = [['todos', 'Todos'], ['casas', 'Casas'], ['interiores', 'Interiores']];

// ===== Conteúdo institucional (texto do site atual) =====
export const SOBRE = {
  intro: [
    'Planejar e construir no litoral baiano exige mais do que um desenho bonito. Exige sensibilidade para entender o clima, respeito à paisagem local e um rigor técnico absoluto na documentação para que a obra saia exatamente como o planejado.',
    'Se você busca um arquiteto em Porto Seguro ou Santa Cruz Cabrália para transformar seu terreno em um refúgio contemporâneo, o foco está em criar espaços que respiram, integram e acolhem.',
  ],
  norteia: 'Para que uma casa seja verdadeiramente contemporânea, ela precisa dialogar com o seu entorno e com a rotina de quem habita. Nosso processo se baseia em três pilares fundamentais:',
  pilares: [
    { n: '01', t: 'Arquitetura Humanizada', img: 'tr-01', p: 'Projetos feitos ao seu estilo. Analisamos detalhadamente a insolação e a dinâmica do vento Nordeste da nossa região para garantir conforto térmico natural, reduzindo a dependência de ar-condicionado e criando ambientes iluminados.' },
    { n: '02', t: 'Conexão com a Natureza e Materiais Autênticos', img: 'detalhe-fachada', p: 'Valorizamos o uso de texturas brutas e elegantes que envelhecem bem com o tempo e a maresia. A composição harmônica entre o concreto aparente, os painéis ripados de madeira, a força da pedra, e um paisagismo integrado (onde a vegetação nativa e espécies abraçam a construção).' },
    { n: '03', t: 'Rigor Técnico e Transparência', img: 'obra-materiais', p: 'Um bom projeto só é real se for executável.' },
  ],
  atuacao: 'Conhecemos e seguimos totalmente de perto as especificidades do plano diretor, códigos de obras municipais, TAC de loteamentos, e os trâmites de licenciamento ambiental de toda a região da Costa do Descobrimento. Isso acelera os processos e evita dores de cabeça burocráticas antes mesmo do primeiro tijolo ser assentado.',
  etica: 'Atuamos de forma totalmente transparente e independente em todas as etapas, priorizando exclusivamente o melhor custo-benefício e a qualidade técnica para o seu projeto.',
  fecho: 'Seja para uma residência unifamiliar ou uma renovação de interiores humanizado, vamos conversar sobre o seu sonho?',
};

export const ESTILO = [
  'Na Costa do Descobrimento, o estilo arquitetônico vai muito além de uma escolha técnica: nasce do diálogo entre o sonho de quem projeta e a alma do lugar. É uma decisão construída a muitas mãos, na qual os proprietários participam desde os primeiros traços, trazendo suas memórias, desejos e a relação afetiva com essa terra tão rica em história e beleza natural.',
  'Mais do que aparência, o estilo revela como os espaços serão sentidos e vividos: como se conectam com a natureza ao redor, quais materiais contam a história da casa, quais técnicas sustentam os sonhos de uma vida e quais intenções dão sentido a cada escolha do arquiteto. A arquitetura, acima de tudo, respeita a importância de cada família em sua essência.',
  'Hoje, mais do que nunca, a arquitetura permite misturas: o rústico com o contemporâneo, o regional com o global. Essa liberdade criativa encontra, em nossa Costa, um cenário perfeito para florescer com respeito à paisagem, à sustentabilidade e à cultura viva de seu povo.',
  'Entender os estilos arquitetônicos por aqui é mais do que reconhecer formas. É valorizar heranças, escutar o território, cultivar memórias e imaginar futuros. No Brasil, projetar é, acima de tudo, um gesto de pertencimento, uma forma de criar com alma brasileira.',
];
export const ESTILO_FECHO = 'Atuar em Porto Seguro, Arraial d’Ajuda, Trancoso, Caraíva, Santa Cruz Cabrália, Santo André, Santo Antônio, Guaiú, Mogiquiçaba e Belmonte é ter a certeza de ter um litoral belíssimo com a necessidade de toda sensibilidade do Arquiteto.';
export const LUGARES = ['Porto Seguro', 'Arraial d’Ajuda', 'Trancoso', 'Caraíva', 'Santa Cruz Cabrália', 'Santo André', 'Santo Antônio', 'Guaiú', 'Mogiquiçaba', 'Belmonte'];

// Como funciona o trabalho (com fotos reais de obra e projeto)
export const FLUXO = [
  { n: '01', t: 'Conversa e leitura do terreno', p: 'Entendo o terreno, o orçamento e o jeito de viver da família. Analiso sol, vento, vegetação e as regras do loteamento.', img: 'obra-terreno' },
  { n: '02', t: 'Estudo preliminar', p: 'Croquis, layout e imagens 3D realistas, para você ver a casa antes de ela existir.', img: 'ps-12b' },
  { n: '03', t: 'Projeto legal e executivo', p: 'Aprovação na prefeitura e no condomínio, e detalhamento completo em BIM, com especificação de materiais.', img: 'obra-materiais' },
  { n: '04', t: 'Obra acompanhada', p: 'Acompanho a execução no local, para a obra sair exatamente como foi planejada.', img: 'obra-andamento' },
];
