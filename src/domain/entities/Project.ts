export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  category: 'web' | 'mobile' | 'backend' | 'fullstack';
  createdAt: Date;
}

export interface ProjectCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
} 