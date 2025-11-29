export interface QuizQuestion {
  id: number;
  text: string;
  category: 'Security' | 'Efficiency' | 'Growth';
}

export interface QuizResult {
  score: number;
  analysis: string;
}

export interface Testimonial {
  name: string;
  company: string;
  quote: string;
  image: string;
}

export enum SectionId {
  HERO = 'hero',
  PROBLEM = 'problem',
  PROCESS = 'process',
  CREDIBILITY = 'credibility',
  OFFER = 'offer',
  CONTACT = 'contact'
}