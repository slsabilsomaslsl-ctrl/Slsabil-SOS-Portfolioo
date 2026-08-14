export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  iconName: string;
  tag: string;
  shortDesc: string;
  funnyExample: {
    scenario: string;
    humorousNote: string;
    professionalOutcome: string;
  };
  features: string[];
  demoType?: 'ai-ad' | 'web-app' | 'tts' | 'study-summary' | 'slides' | 'kids-video' | 'freelance' | 'branding' | 'stickers' | 'story-pdf';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categorySlug: 'web' | 'apps' | 'ai' | 'design' | 'content';
  description: string;
  image: string;
  tags: string[];
  link?: string;
  isSpecialNote?: boolean;
  specialNoteText?: string;
  featured?: boolean;
  date?: string;
  client?: string;
}

export interface ClientInquiry {
  id: string;
  clientName: string;
  contactInfo: string; // Email, Instagram, or Phone
  serviceRequired: string;
  projectBudget?: string;
  details: string;
  createdAt: string;
  status: 'new' | 'in_review' | 'contacted' | 'completed';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
