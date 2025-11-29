export interface User {
  id: string;
  name: string;
  isAnonymous: boolean;
  avatar?: string;
}

export interface Story {
  id: number;
  author: string;
  condition: string;
  content: string;
  likes: number;
  tags: string[];
}

export interface Community {
  id: string;
  name: string;
  members: number;
  description: string;
  image: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  reviews: number;
}

export enum LoginMode {
  ANONYMOUS = 'ANONYMOUS',
  AADHAAR = 'AADHAAR'
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}
