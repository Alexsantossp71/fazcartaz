import type { PosterFormat, PosterState, PosterTemplate } from '../types/poster';

export type QuickExample = {
  id: string;
  name: string;
  description: string;
  values: Pick<PosterState, 'title' | 'subtitle' | 'highlight' | 'price' | 'footer'>;
};

export const formats: PosterFormat[] = [
  {
    id: 'square',
    name: 'Post quadrado',
    description: '1080 × 1080 — Instagram, WhatsApp e Facebook',
    width: 1080,
    height: 1080,
  },
  {
    id: 'story',
    name: 'Story / Status',
    description: '1080 × 1920 — Stories e status do WhatsApp',
    width: 1080,
    height: 1920,
  },
  {
    id: 'a4',
    name: 'A4 vertical',
    description: '794 × 1123 — impressão simples',
    width: 794,
    height: 1123,
  },
];

export const templates: PosterTemplate[] = [
  {
    id: 'mercado',
    name: 'Promoção de Mercado',
    category: 'Comércio',
    description: 'Oferta rápida para mercado, quitanda, padaria ou loja de bairro.',
    icon: '🛒',
    layout: 'promo',
    defaults: {
      title: 'OFERTA DO DIA',
      subtitle: 'Tomate selecionado fresquinho para sua família',
      highlight: 'SÓ HOJE',
      price: 'R$ 4,99',
      footer: 'Peça pelo WhatsApp • Entrega no bairro',
      backgroundColor: '#0f9f55',
      accentColor: '#ffd23f',
      textColor: '#ffffff',
    },
  },
  {
    id: 'oferta-semana',
    name: 'Oferta da Semana',
    category: 'Comércio',
    description: 'Modelo chamativo para divulgar promoções de fim de semana.',
    icon: '🔥',
    layout: 'promo',
    defaults: {
      title: 'OFERTAS IMPERDÍVEIS',
      subtitle: 'Produtos selecionados com preço especial para economizar de verdade',
      highlight: 'FIM DE SEMANA',
      price: 'até 40% OFF',
      footer: 'Válido enquanto durarem os estoques',
      backgroundColor: '#b91c1c',
      accentColor: '#fde047',
      textColor: '#ffffff',
    },
  },
  {
    id: 'produto-whatsapp',
    name: 'Produto para WhatsApp',
    category: 'Vendas',
    description: 'Card simples para enviar produto, preço e contato pelo WhatsApp.',
    icon: '📦',
    layout: 'social',
    defaults: {
      title: 'PRODUTO EM DESTAQUE',
      subtitle: 'Qualidade, preço justo e entrega rápida para você comprar sem sair de casa.',
      highlight: 'PEÇA AGORA',
      price: 'Chame no WhatsApp',
      footer: '(13) 99999-9999 • Entrega local',
      backgroundColor: '#064e3b',
      accentColor: '#34d399',
      textColor: '#ffffff',
    },
  },
  {
    id: 'evento',
    name: 'Evento / Aniversário',
    category: 'Eventos',
    description: 'Convite ou divulgação de festa, reunião, culto ou encontro.',
    icon: '🎉',
    layout: 'event',
    defaults: {
      title: 'FESTA DE ANIVERSÁRIO',
      subtitle: 'Venha comemorar com a gente em uma tarde especial',
      highlight: 'SÁBADO • 19H',
      price: 'Entrada grátis',
      footer: 'Rua das Flores, 123 • Confirme sua presença',
      backgroundColor: '#6d28d9',
      accentColor: '#f472b6',
      textColor: '#ffffff',
    },
  },
  {
    id: 'festa-junina',
    name: 'Festa Junina',
    category: 'Eventos',
    description: 'Cartaz temático para festa junina, quermesse ou evento escolar.',
    icon: '🌽',
    layout: 'event',
    defaults: {
      title: 'ARRAIÁ DA COMUNIDADE',
      subtitle: 'Comidas típicas, música, brincadeiras e muita diversão para toda a família.',
      highlight: '29 DE JUNHO • 18H',
      price: 'Entrada solidária',
      footer: 'Traga 1 kg de alimento • Quadra da escola',
      backgroundColor: '#92400e',
      accentColor: '#f59e0b',
      textColor: '#fff7ed',
    },
  },
  {
    id: 'culto-evento',
    name: 'Culto / Encontro',
    category: 'Comunidade',
    description: 'Divulgação de culto, encontro, palestra ou programação especial.',
    icon: '🙏',
    layout: 'event',
    defaults: {
      title: 'ENCONTRO ESPECIAL',
      subtitle: 'Uma noite de comunhão, palavra e renovação para toda a família.',
      highlight: 'DOMINGO • 19H',
      price: 'Você é nosso convidado',
      footer: 'Rua Principal, 250 • Entrada gratuita',
      backgroundColor: '#1e3a8a',
      accentColor: '#93c5fd',
      textColor: '#ffffff',
    },
  },
  {
    id: 'aviso',
    name: 'Aviso / Comunicado',
    category: 'Comunidade',
    description: 'Comunicado direto para escola, condomínio, igreja ou grupo.',
    icon: '📢',
    layout: 'notice',
    defaults: {
      title: 'AVISO IMPORTANTE',
      subtitle: 'Não haverá atendimento nesta sexta-feira devido à manutenção interna.',
      highlight: 'ATENÇÃO',
      price: 'Voltamos na segunda',
      footer: 'Agradecemos a compreensão de todos.',
      backgroundColor: '#f8fafc',
      accentColor: '#ef4444',
      textColor: '#111827',
    },
  },
  {
    id: 'aviso-escolar',
    name: 'Aviso Escolar',
    category: 'Educação',
    description: 'Comunicado para reunião, prova, entrega de trabalhos ou eventos escolares.',
    icon: '🎓',
    layout: 'notice',
    defaults: {
      title: 'REUNIÃO DE PAIS',
      subtitle: 'Convidamos os responsáveis para acompanhar avisos importantes do semestre.',
      highlight: 'ESCOLA',
      price: 'Quarta-feira às 18h30',
      footer: 'Coordenação pedagógica • Sua presença é importante.',
      backgroundColor: '#eff6ff',
      accentColor: '#2563eb',
      textColor: '#0f172a',
    },
  },
  {
    id: 'social',
    name: 'Card para Rede Social',
    category: 'Redes sociais',
    description: 'Post simples para frase, chamada, lançamento ou conteúdo educativo.',
    icon: '✨',
    layout: 'social',
    defaults: {
      title: 'TRANSFORME SUA IDEIA EM CARTAZ',
      subtitle: 'Crie uma arte bonita em poucos cliques e compartilhe nas redes sociais.',
      highlight: 'NOVO',
      price: 'Comece agora',
      footer: '@seu_perfil • www.seusite.com',
      backgroundColor: '#0f172a',
      accentColor: '#38bdf8',
      textColor: '#ffffff',
    },
  },
];

export const quickExamples: QuickExample[] = [
  {
    id: 'promo-relampago',
    name: 'Promoção relâmpago',
    description: 'Chamada pronta para venda rápida.',
    values: {
      title: 'PROMOÇÃO RELÂMPAGO',
      subtitle: 'Aproveite preços especiais por tempo limitado. Garanta o seu antes que acabe.',
      highlight: 'SÓ HOJE',
      price: 'a partir de R$ 9,99',
      footer: 'Chame no WhatsApp e reserve agora',
    },
  },
  {
    id: 'aviso-comunidade',
    name: 'Aviso de comunidade',
    description: 'Comunicado objetivo e educado.',
    values: {
      title: 'COMUNICADO IMPORTANTE',
      subtitle: 'Informamos que haverá alteração no horário de atendimento nesta semana.',
      highlight: 'ATENÇÃO',
      price: 'Novo horário: 9h às 17h',
      footer: 'Obrigado pela compreensão.',
    },
  },
  {
    id: 'convite-evento',
    name: 'Convite de evento',
    description: 'Texto para evento gratuito.',
    values: {
      title: 'VOCÊ É NOSSO CONVIDADO',
      subtitle: 'Participe desse encontro especial com música, conversa e muita alegria.',
      highlight: 'SÁBADO • 18H',
      price: 'Entrada gratuita',
      footer: 'Traga sua família e amigos.',
    },
  },
  {
    id: 'post-educativo',
    name: 'Post educativo',
    description: 'Chamada para conteúdo ou aula.',
    values: {
      title: 'DICA RÁPIDA PARA ESTUDAR MELHOR',
      subtitle: 'Separe o conteúdo em blocos pequenos e revise com perguntas ao final.',
      highlight: 'ESTUDOS',
      price: 'Salve para ver depois',
      footer: '@seu_perfil • Compartilhe com um amigo',
    },
  },
];

export const getTemplate = (templateId: string) =>
  templates.find((template) => template.id === templateId) ?? templates[0];

export const getQuickExample = (exampleId: string) =>
  quickExamples.find((example) => example.id === exampleId) ?? quickExamples[0];

export const getFormat = (formatId: PosterState['formatId']) =>
  formats.find((format) => format.id === formatId) ?? formats[0];

export const createDefaultPosterState = (): PosterState => ({
  templateId: templates[0].id,
  formatId: formats[0].id,
  ...templates[0].defaults,
});
