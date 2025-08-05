import { Experience, ExperienceCategory } from '../../domain/entities/Experience';

export interface ExperienceService {
  getExperiences(): Promise<Experience[]>;
  getCurrentExperience(): Promise<Experience | null>;
  getExperiencesByType(type: string): Promise<Experience[]>;
  getExperienceById(id: string): Promise<Experience | null>;
  getExperienceCategories(): Promise<ExperienceCategory[]>;
} 