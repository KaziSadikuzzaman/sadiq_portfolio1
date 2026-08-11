export type ProjectCategory = 'All' | 'Full-Stack' | 'UI/UX' | 'System Design' | 'WordPress' | 'Mobile';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  image: string;
  colSpanDesktop: 4 | 8 | 12;
  iconName: string;
  metrics?: { label: string; value: string }[];
  highlights?: string[];
  architectureSummary?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
}

export interface TechItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'CMS' | 'DevOps';
  iconName?: string;
  image?: string;
  description: string;
  proficiency: number; // percentage
  yearsExperience: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  details: string[];
  estimatedDelivery: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface ProjectInitializerData {
  projectType: string;
  budget: string;
  timeline: string;
  description: string;
  email: string;
  phone?: string;
}

export interface ConsultantResponse {
  recommendation: string;
  techStack: string[];
  estimatedTimeline: string;
  keyConsiderations: string[];
}
