export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  image?: string;
  category?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  category: 'Full-Stack' | 'AI & ML' | 'Mobile' | 'Design';
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number }[];
  iconName: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  companyOrSchool: string;
  description: string;
  type: 'education' | 'experience';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
