export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  status: 'Production' | 'Development';
  link?: string;
  github?: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  id: number;
  school: string;
  level: string;
  period?: string;
}

export interface Achievement {
  id: number;
  title: string;
  detail: string;
  year?: string;
}

export interface TechStack {
  category: string;
  items: string[];
}
