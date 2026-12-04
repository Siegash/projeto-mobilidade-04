export const PROJECT_URLS = {
  canvaVideoEmbed:
    'https://www.canva.com/design/DAHcmc0vFUc/6fiTzfsjcWJt9AFYMMgebg/watch?embed',
  canvaVideoDirect:
    'https://www.canva.com/design/DAHcmc0vFUc/6fiTzfsjcWJt9AFYMMgebg/watch',
  googleFormEmbed:
    'https://docs.google.com/forms/d/e/1FAIpQLSecmXyALKcnMqV8XyHye6I9Ln1LhCalQi-X08awBEgA_pQmKA/viewform?embedded=true',
  googleFormDirect:
    'https://docs.google.com/forms/d/e/1FAIpQLSecmXyALKcnMqV8XyHye6I9Ln1LhCalQi-X08awBEgA_pQmKA/viewform',
  pdfGuide:
    'https://siegash.github.io/projeto-mobilidade/pdf/guia-mobilidade.pdf',
} as const;

export const GENERATED_IMAGES = {
  heroMobility: '/src/assets/images/hero_urban_mobility_1796408235374.jpg',
  guideCover: '/src/assets/images/guide_mobility_cover_1796408235409.jpg',
} as const;

export type TransportModeId = 'car' | 'bus' | 'rail' | 'active';

export interface TransportMode {
  id: TransportModeId;
  label: string;
  shortLabel: string;
  co2GramsPerKm: number;
  productiveShare: number;
  spaceM2PerPerson: number;
  description: string;
}

export const TRANSPORT_MODES: TransportMode[] = [
  {
    id: 'car',
    label: 'Carro individual',
    shortLabel: 'Carro',
    co2GramsPerKm: 171,
    productiveShare: 0.05,
    spaceM2PerPerson: 18,
    description:
      'Maior flexibilidade porta a porta, porém alta exposição a congestionamentos e maior ocupação viária.',
  },
  {
    id: 'bus',
    label: 'Ônibus / Corredor BRT',
    shortLabel: 'Ônibus',
    co2GramsPerKm: 45,
    productiveShare: 0.45,
    spaceM2PerPerson: 2.2,
    description:
      'Reduz significativamente o espaço ocupado por passageiro, especialmente em faixas exclusivas.',
  },
  {
    id: 'rail',
    label: 'Metrô / Trem urbano',
    shortLabel: 'Metrô / Trem',
    co2GramsPerKm: 18,
    productiveShare: 0.6,
    spaceM2PerPerson: 1.5,
    description:
      'Previsibilidade de horário independente do tráfego de superfície e baixíssima emissão por viagem.',
  },
  {
    id: 'active',
    label: 'Bicicleta / Caminhada',
    shortLabel: 'Ativo',
    co2GramsPerKm: 0,
    productiveShare: 0.85,
    spaceM2PerPerson: 2.0,
    description:
      'Zero emissão direta, ganho imediato em saúde cardiovascular e previsibilidade em trajetos curtos e médios.',
  },
];

export const HERO_METRICS = [
  {
    value: '48 min',
    label: 'Média diária estimada de deslocamento urbano (ida e volta)',
  },
  {
    value: '192 h/ano',
    label: 'Equivalente a 8 dias completos imobilizados no trânsito',
  },
  {
    value: '8,2×',
    label: 'Mais espaço viário ocupado por um carro frente ao ônibus',
  },
  {
    value: 'Acessível',
    label: 'Suporte a Libras (VLibras), alto contraste e leitura facilitada',
  },
] as const;

export const GUIDE_CHAPTERS = [
  {
    index: '01.',
    title: 'Diagnóstico do Tempo Urbano',
    summary:
      'Como gargalos viários transformam minutos diários em semanas perdidas ao longo do ano.',
  },
  {
    index: '02.',
    title: 'Integração entre Modais',
    summary:
      'Critérios práticos para combinar transporte coletivo, bicicleta e trajetos a pé com previsibilidade.',
  },
  {
    index: '03.',
    title: 'Planejamento de Rotas e Horários',
    summary:
      'Estratégias de deslocamento fora de pico e escolhas cotidianas que reduzem o estresse viário.',
  },
  {
    index: '04.',
    title: 'Saúde, Economia e Cidade',
    summary:
      'O impacto direto da mobilidade ativa e coletiva no orçamento doméstico e na qualidade do ar.',
  },
] as const;

export interface TranscriptSegment {
  time: string;
  speakerOrCue: string;
  audioCue?: string;
  text: string;
  librasKeywords: string[];
}

export const VIDEO_TRANSCRIPT_SEGMENTS: TranscriptSegment[] = [
  {
    time: '00:00',
    speakerOrCue: 'Abertura Visual',
    audioCue: '[Áudio: som ambiente de avenida movimentada e música instrumental leve]',
    text: 'Quanto do seu dia fica parado entre semáforos e congestionamentos? O projeto Mobilidade Urbana analisa como o tempo no trânsito afeta a saúde, o descanso e o convívio nas cidades.',
    librasKeywords: ['TEMPO', 'TRÂNSITO', 'CIDADE'],
  },
  {
    time: '00:28',
    speakerOrCue: 'Comparativo de Espaço Viário',
    audioCue: '[Áudio: transição sonora discreta para narração explicativa]',
    text: 'Um único ônibus articulado ou corredor BRT transporta dezenas de pessoas utilizando apenas uma fração da pista necessária para transportar o mesmo público em automóveis individuais.',
    librasKeywords: ['ÔNIBUS', 'PESSOAS', 'ESPAÇO'],
  },
  {
    time: '00:58',
    speakerOrCue: 'Impacto Acumulado no Ano',
    audioCue: '[Áudio: destaque rítmico acompanhando contagem de horas na tela]',
    text: 'Sessenta minutos diários de deslocamento somam cerca de 240 horas em um ano útil — o equivalente a dez dias inteiros de 24 horas dedicados apenas ao trajeto.',
    librasKeywords: ['HORA', 'ANO', 'EQUIVALENTE'],
  },
  {
    time: '01:28',
    speakerOrCue: 'Caminhos e Alternativas Práticas',
    audioCue: '[Áudio: música calma com som de sineta de bicicleta ao fundo]',
    text: 'Integrar transporte coletivo sobre trilhos, faixas exclusivas de ônibus, bicicletas e caminhadas curtas devolve previsibilidade à rotina e reduz emissões de carbono.',
    librasKeywords: ['BICICLETA', 'METRÔ', 'FUTURO'],
  },
  {
    time: '01:55',
    speakerOrCue: 'Encerramento e Convite',
    audioCue: '[Áudio: encerramento musical suave]',
    text: 'Responda à pesquisa rápida abaixo do vídeo e acesse gratuitamente o Guia de Mobilidade Urbana em PDF para aprofundar estratégias no seu dia a dia.',
    librasKeywords: ['PESQUISA', 'GUIA', 'LIVRE'],
  },
];

export interface LibrasTerm {
  term: string;
  glosa: string;
  handshape: string;
  movement: string;
  usage: string;
}

export const LIBRAS_GLOSSARY: LibrasTerm[] = [
  {
    term: 'Mobilidade Urbana',
    glosa: 'MOVER + CIDADE',
    handshape: 'Mãos abertas em deslocamento alternado; depois dedos unidos formando prédios/casas.',
    movement: 'Movimento contínuo para frente seguido de contorno horizontal do espaço urbano.',
    usage: 'Deslocamento das pessoas pelas vias, calçadas e sistemas de transporte da cidade.',
  },
  {
    term: 'Trânsito / Congestionamento',
    glosa: 'CARRO + FILA-PARADA',
    handshape: 'Mãos em "S" simulando volante, depois mãos planas verticais alinhadas uma atrás da outra.',
    movement: 'Avanço curto interrompido com pequena vibração de espera.',
    usage: 'Acúmulo de veículos nas vias com redução severa de velocidade.',
  },
  {
    term: 'Transporte Coletivo (Ônibus)',
    glosa: 'ÔNIBUS',
    handshape: 'Mão esquerda em base plana e mão direita em "U" ou volante grande inclinado.',
    movement: 'Giro amplo de direção característico de veículos pesados.',
    usage: 'Deslocamento compartilhado em corredores exclusivos ou linhas urbanas.',
  },
  {
    term: 'Bicicleta / Ciclovia',
    glosa: 'BICICLETA + CAMINHO',
    handshape: 'Punhos fechados em "S" na altura do peito; depois mãos paralelas traçando faixa.',
    movement: 'Rotação alternada simulando pedais e linha reta paralela à via.',
    usage: 'Modal ativo de zero emissão utilizado em trajetos curtos e médios.',
  },
  {
    term: 'Tempo Perdido',
    glosa: 'HORA + PERDER',
    handshape: 'Dedo indicador tocando o pulso (relógio) seguido de mão deslizando para baixo abrindo os dedos.',
    movement: 'Toque duplo no pulso e abertura descendente indicando escoamento.',
    usage: 'Horas diárias consumidas sem aproveitamento produtivo ou descanso.',
  },
  {
    term: 'Acessibilidade',
    glosa: 'ACESSIBILIDADE (INCLUSÃO)',
    handshape: 'Mão dominante em "A" ou aberta encontrando a outra mão em abertura acolhedora.',
    movement: 'Movimento circular suave de integração sem barreiras.',
    usage: 'Garantia de comunicação visual, legendas, Libras e autonomia para pessoas surdas.',
  },
];
