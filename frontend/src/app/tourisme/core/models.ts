export type SiteCategory = 'histoire' | 'culture' | 'mer' | 'ville';

export interface Site {
  id: string;
  name: string;
  tagline: string;
  category: SiteCategory;
  image: string;
  description: string;
  highlights: string[];
  duration: string;
  access: string;
  unesco?: boolean;
}

export interface Dish {
  name: string;
  description: string;
  type: 'plat' | 'street-food' | 'douceur' | 'boisson';
  image?: string;
}

export interface TunisEvent {
  name: string;
  period: string;
  month: number; // 1-12, mois principal
  place: string;
  description: string;
}

export interface Tip {
  icon: string;
  title: string;
  text: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export const CATEGORY_LABELS: Record<SiteCategory, string> = {
  histoire: 'Histoire & patrimoine',
  culture: 'Musées & culture',
  mer: 'Mer & détente',
  ville: 'Ville moderne',
};
