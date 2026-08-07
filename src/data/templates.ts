import type { PosterFormat, PosterState, PosterTemplate } from '../types/poster';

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

export const getTemplate = (templateId: string) =>
  templates.find((template) => template.id === templateId) ?? templates[0];

export const getFormat = (formatId: PosterState['formatId']) =>
  formats.find((format) => format.id === formatId) ?? formats[0];

export const createDefaultPosterState = (): PosterState => ({
  templateId: templates[0].id,
  formatId: formats[0].id,
  ...templates[0].defaults,
});
