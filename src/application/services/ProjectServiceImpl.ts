import { ProjectService } from '../ports/ProjectService';
import { ProjectRepository } from '../../domain/repositories/ProjectRepository';
import { Project, ProjectCategory } from '../../domain/entities/Project';

export class ProjectServiceImpl implements ProjectService {
  constructor(private projectRepository: ProjectRepository) {}

  async getProjects(): Promise<Project[]> {
    return this.projectRepository.getProjects();
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return this.projectRepository.getFeaturedProjects();
  }

  async getProjectsByCategory(category: string): Promise<Project[]> {
    return this.projectRepository.getProjectsByCategory(category);
  }

  async getProjectById(id: string): Promise<Project | null> {
    return this.projectRepository.getProjectById(id);
  }

  async getProjectCategories(): Promise<ProjectCategory[]> {
    return this.projectRepository.getProjectCategories();
  }
} 