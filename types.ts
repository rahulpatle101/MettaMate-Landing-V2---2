export interface Event {
  id: string;
  title: string;
  date: string;
  type: 'Online' | 'In-Person';
  location?: string;
  imageUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface StoryItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  imageUrl: string;
}