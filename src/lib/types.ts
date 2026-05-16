export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  ayushSystem: 'Ayurveda' | 'Yoga' | 'Unani' | 'Siddha' | 'Homeopathy';
  medicinalUses: string[];
  description: string;
  image: string;
  model3d?: string;
  cultivationInfo: CultivationInfo;
}

export interface CultivationInfo {
  season: string;
  climate: string;
  soilType: string;
  phRange: string;
  wateringSchedule: string;
  fertilizer: string;
  pestControl: string;
  harvestPeriod: string;
  yieldEstimation: string;
}

export interface PlantIdentificationResult {
  plantName: string;
  scientificName: string;
  confidence: number;
  medicinalUses: string[];
  ayushSystem: string;
  description: string;
  botanicalMarkers?: string[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'herbs' | 'seeds' | 'fertilizers' | 'tools';
  image: string;
  inStock: boolean;
  rating: number;
  benefits?: string[];
  ingredients?: string[];
  usage?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  savedPlants: string[];
  orderHistory: Order[];
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
}

export type SyllabusLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type AYUSHSystem = 'Ayurveda' | 'Yoga' | 'Unani' | 'Siddha' | 'Homeopathy';

export interface Quiz {
  id: string;
  title: string;
  level: SyllabusLevel;
  system: AYUSHSystem;
  topicId: string;
  questions: QuizQuestion[];
}

export interface QuizTopic {
  id: string;
  name: string;
  level: SyllabusLevel;
  system: AYUSHSystem;
  description: string;
  syllabus: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface AyushSystemDetail {
  id: string;
  name: AYUSHSystem;
  tagline: string;
  description: string;
  heroImage: string;
  origin: string;
  history: string;
  principles: string;
  corePrinciples: {
    title: string;
    description: string;
  }[];
  treatments: string[];
  modernApplications: string[];
}
