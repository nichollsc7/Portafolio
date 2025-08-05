import { Project, ProjectCategory } from '../../domain/entities/Project';

export interface ProjectService {
  getProjects(): Promise<Project[]>;
  getFeaturedProjects(): Promise<Project[]>;
  getProjectsByCategory(category: string): Promise<Project[]>;
  getProjectById(id: string): Promise<Project | null>;
  getProjectCategories(): Promise<ProjectCategory[]>;
} 