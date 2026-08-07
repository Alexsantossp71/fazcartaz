export type TemplateLayout = 'promo' | 'event' | 'notice' | 'social';

export type PosterFormat = {
  id: 'square' | 'story' | 'a4';
  name: string;
  description: string;
  width: number;
  height: number;
};

export type PosterState = {
  templateId: string;
  formatId: PosterFormat['id'];
  title: string;
  subtitle: string;
  highlight: string;
  price: string;
  footer: string;
  backgroundColor: string;
  accentColor: string;
  textColor: string;
  imageDataUrl?: string;
};

export type PosterTemplate = {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  layout: TemplateLayout;
  defaults: Omit<PosterState, 'templateId' | 'formatId' | 'imageDataUrl'>;
};
