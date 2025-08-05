import { Experience, ExperienceCategory } from '../entities/Experience';

export interface ExperienceRepository {
  getExperiences(): Promise<Experience[]>;
  getCurrentExperience(): Promise<Experience | null>;
  getExperiencesByType(type: string): Promise<Experience[]>;
  getExperienceById(id: string): Promise<Experience | null>;
  getExperienceCategories(): Promise<ExperienceCategory[]>;
} 