export interface Service {
  id: string;
  name: string;
  description: string;
  priceFrom: string | null;
  image: string;
  category: string;
  details: string[];
  features: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number | null;
  date: string | null;
}

export interface ProcessStep {
  id: string;
  number: number;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: 'vk' | 'tg' | 'wa' | 'yt';
}
