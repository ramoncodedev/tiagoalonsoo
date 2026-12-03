// Manifesto de imagens do site antigo (Wix). A chave vira /img/<chave>-800.webp e -1600.webp.
// `id` = nome do arquivo em static.wixstatic.com/media/<prefixo>_<id>~mv2.<ext>
// Rode `npm run imagens` para baixar os originais e gerar os WebP.

export const MEDIA_BASE = 'https://static.wixstatic.com/media/';

export const IMAGES = {
  logo:            { file: 'c8a629_80069f3f9b1d4d0a95537214ec84f254~mv2.png', alt: 'Tiago Alonso Arquitetura e Interiores', keepPng: true },

  // Hero e destaques
  'hero-poster':   { file: 'c8a629_d81747677f164ff5bf55ecb9dc9c17b4~mv2.jpg', alt: 'Casa de telhado cerâmico entre jardins tropicais ao entardecer' },
  'fazenda-lago':  { file: 'c8a629_daf43a8a26de40a9892d2445ca336288~mv2.jpg', alt: 'Casa na Fazenda Madeira refletida no lago ao entardecer' },
  'fazenda-lago-2':{ file: 'c8a629_6f24d6015a3447168e920c3432a10217~mv2.jpg', alt: 'Casa na Fazenda Madeira com deck sobre o lago' },
  'fazenda-escada':{ file: 'c8a629_53510efe1aa04e70a4aa7ef5f94ffe77~mv2.jpg', alt: 'Varanda de madeira e escada da casa na fazenda' },

  // Projetos documentados no portfólio do site antigo
  'casa-sg':       { file: 'c8a629_d3239e8687264594b2b88610d0b1f5d2~mv2.jpg', alt: 'Casa SG em Porto Seguro: fachada em pedra e madeira' },
  'casa-vr':       { file: 'c8a629_c104687db93e4cc5b91a204b44d7f660~mv2.jpg', alt: 'Casa VR na Marina Santo André, Santa Cruz Cabrália' },
  'casa-gm':       { file: 'c8a629_92077569730c4542b7b52de60d8115b2~mv2.jpg', alt: 'Casa GM em Santo André com pergolado e jardim tropical' },

  // Porto Seguro
  'ps-01': { file: 'c8a629_693d4065f6064d74a0af2835a6c3eda9~mv2.jpg', alt: 'Residência contemporânea em Porto Seguro com volumes de pedra e vidro' },
  'ps-02': { file: 'c8a629_273654955cbc4c23b0523cfbbc9abad2~mv2.jpg', alt: 'Fachada com marquise e parede de pedra em Porto Seguro' },
  'ps-03': { file: 'c8a629_beb37f17b3c64c38872b4afc704dabd4~mv2.jpg', alt: 'Garagem com ripado de madeira e jardim vertical' },
  'ps-04': { file: 'c8a629_0aa335d87c574d2cba0e1b828f7ac802~mv2.jpg', alt: 'Casa com pedra aparente e paisagismo tropical' },
  'ps-05': { file: 'c8a629_a56bdec5ee3e4e6c9cc76c908f19ce49~mv2.jpg', alt: 'Casa com espelho d’água e gramado' },
  'ps-06': { file: 'c8a629_837ae3834f6c43ffaf6a31e1b8a142b5~mv2.jpg', alt: 'Residência com balanço estrutural e fachada em madeira' },
  'ps-07': { file: 'c8a629_6a0ec8c5286847ba9d22c00aa9788bcd~mv2.jpg', alt: 'Volumes brancos com pedra e brise de madeira' },
  'ps-08': { file: 'c8a629_817b58c6a7244b9384f85300c52757d9~mv2.jpg', alt: 'Casa branca com pedra e palmeiras' },
  'ps-09': { file: 'c8a629_cfbc60450fed4b4e874a99b5c7135b29~mv2.jpg', alt: 'Casa em dois níveis integrada ao jardim' },
  'ps-10': { file: 'c8a629_4ff523459bbe431d9dcf7942134ec3ae~mv2.jpg', alt: 'Varanda com guarda-corpo de vidro e garagem em pedra' },
  'ps-11': { file: 'c8a629_89417a31362a49939e0c1ef75df8d0cf~mv2.jpg', alt: 'Casa branca com varanda iluminada à noite' },
  'ps-12': { file: 'c8a629_197815' , alt: '' }, // placeholder substituído abaixo
  'ps-13': { file: 'c8a629_f6577b49ad534b2ea60c05dce1242cc0~mv2.jpg', alt: 'Casa litoral com esquadrias azuis' },
  'ps-14': { file: 'c8a629_2fbf29186f25465293ff34831b87fbee~mv2.jpg', alt: 'Casa com pergolado de madeira e deck sobre a piscina' },
  'ps-15': { file: 'c8a629_5dd5f28dc04b446fb01a3fc2c3907082~mv2.jpg', alt: 'Casa de pedra com piscina e espreguiçadeiras' },
  'ps-16': { file: 'c8a629_67eab64e8bf44fbda3cb794f7a606ad1~mv2.jpg', alt: 'Garagem em madeira com jardim' },
  'ps-17': { file: 'c8a629_6661f6961a45414c9f094ef166d00858~mv2.jpg', alt: 'Residência de dois pavimentos com revestimento em pedra' },

  // Trancoso
  'tr-01': { file: 'c8a629_81d3f4ef11fc49219cffe2c423903491~mv2.jpg', alt: 'Casa de praia em Trancoso vista da piscina' },
  'tr-02': { file: 'c8a629_3cb23f1605784a30bdbfbcf1007cc2f6~mv2.jpg', alt: 'Casa térrea de telhado cerâmico em Trancoso' },
  'tr-03': { file: 'c8a629_8278147ade914d4b991b048fe187f40a~mv2.jpg', alt: 'Quarto com dossel branco e pé-direito alto' },

  // Santa Cruz Cabrália / Santo André
  'scc-01': { file: 'c8a629_65c66565050d49a4887025234946df11~mv2.jpg', alt: 'Caminho de pedra em jardim de casa em Santa Cruz Cabrália' },
  'scc-02': { file: 'c8a629_4c1e506f46d24f2cb55eabd009023683~mv2.jpg', alt: 'Casa com cobertura verde e caminho de pedra' },
  'scc-03': { file: 'c8a629_eef11290d538409dbd270e434ed41dd2~mv2.jpg', alt: 'Pergolado de madeira sobre piscina em Santo André' },
  'scc-04': { file: 'c8a629_9d5c666e04ed460b8e49342c3235d590~mv2.jpg', alt: 'Casa entre palmeiras em Santa Cruz Cabrália' },
  'scc-05': { file: 'c8a629_8b7df108457c4a7c8fb836d60eb5c13b~mv2.jpg', alt: 'Casa térrea com forro de madeira e garagem' },
  'scc-06': { file: 'c8a629_02e1dde515c247c6b39aa455a6319ed4~mv2.jpg', alt: 'Pórtico de madeira projetado para a Tarifa dos Pescadores' },

  // Arraial d'Ajuda
  'ar-01': { file: 'c8a629_cd1b7de40f0a45338811e20e910abad1~mv2.jpg', alt: 'Casa em Arraial d’Ajuda com água corrente e vegetação' },
  'ar-02': { file: 'c8a629_dd0b9589c01649549e8b7bd431e7f20d~mv2.jpg', alt: 'Casa em Arraial d’Ajuda com pedra aparente' },

  // Interiores
  'int-quarto':   { file: 'c8a629_2ee3022bbac04c4aba203c5d34e04447~mv2.jpg', alt: 'Quarto com painel azul-acinzentado e quadro de igreja' },
  'int-escritorio':{ file: 'c8a629_88c7a0bf67c24bd1b556dfd4a6f8d9d3~mv2.jpg', alt: 'Escritório com estante e marcenaria sob medida' },
  'int-adega':    { file: 'c8a629_3e7524c1ce9747939fb703a930b21c85~mv2.jpg', alt: 'Adega de vidro integrada à sala em pedra e madeira' },
  'int-suite':    { file: 'c8a629_4468589fa61f48a4943ba64a2285e75e~mv2.jpg', alt: 'Suíte com cabeceira estofada e iluminação linear' },

  // Obra e terreno (consultoria)
  'obra-terreno':   { file: 'c8a629_796cff3683164bf8ac4c0a9d2c607384~mv2.jpg', alt: 'Terreno com vegetação litorânea antes do projeto' },
  'obra-andamento': { file: 'c8a629_725ebce39594491e97f207b2e20e6f30~mv2.jpg', alt: 'Obra em andamento com estrutura de madeira' },
  'obra-materiais': { file: 'c8a629_ef546d9aef3245b89a8a4d6bc4ffb443~mv2.jpg', alt: 'Amostras de materiais e acabamentos' },
  'obra-mar':       { file: 'c8a629_840389eca3894cc8886b644bf64ec8e0~mv2.jpg', alt: 'Obra com vista para o mar' },
  'obra-pedra':     { file: 'c8a629_b41a271088084734bac38930db224672~mv2.jpg', alt: 'Detalhe de pedra e vidro em obra' },

  // Pessoas e detalhes
  'tiago':       { file: 'c8a629_232ed6f40d304adcb9035b5bb57cba32~mv2.jpg', alt: 'Tiago Alonso, arquiteto' },
  'detalhe-lanterna': { file: 'c8a629_9cf1059c6e5f4160ba352be98e7b05bf~mv2.jpg', alt: 'Detalhe de marcenaria com lanterna' },
  'detalhe-arvore':   { file: 'c8a629_a139c6aedb1443f0b23d79a7c4f99f61~mv2.jpg', alt: 'Árvore e mesa de madeira no gramado' },
  'detalhe-entrada':  { file: 'c8a629_1225d0a43d154679968902e0488a90c8~mv2.jpg', alt: 'Entrada de casa com vasos e telhado cerâmico' },
  'detalhe-fachada':  { file: 'c8a629_f989b8ae7223499c9f6dd376643a320d~mv2.jpg', alt: 'Detalhe de fachada com varanda e jardim' },
  'paisagem-lagoa':   { file: 'c8a629_f272c4c59d184b21841d18ab5db08959~mv2.jpg', alt: 'Paisagem da Costa do Descobrimento' },
  'paisagem-mesa':    { file: 'c8a629_df3759572e1142b79e22e7997572f72a~mv2.jpg', alt: 'Área de convivência sob árvore' },
  'ps-12b':           { file: 'c8a629_b5b8f752b5314a7cace9d0464d86aa09~mv2.jpg', alt: 'Casa de telhado cerâmico na mata' },
  'ps-12c':           { file: 'c8a629_791151207c434acf9026a3df6e8ed35d~mv2.jpg', alt: 'Pergolado e piscina sinuosa no jardim' },
  'ps-12d':           { file: 'c8a629_1978156b53c34fea9ff99ca4a7a22dd0~mv2.jpg', alt: 'Casa em níveis cercada de folhagens' },
  'ps-12e':           { file: 'c8a629_7e894f24dbcd498ea7b992fb96810134~mv2.jpg', alt: 'Varanda com iluminação e telhado em balanço' },
};

// remove entradas placeholder
delete IMAGES['ps-12'];

export const HERO_VIDEO = 'https://video.wixstatic.com/video/c8a629_4d85974a750a44b18a001bf2d8c7e795/1080p/mp4/file.mp4';
