import { ExperienceService } from '../ports/ExperienceService';
import { ExperienceRepository } from '../../domain/repositories/ExperienceRepository';
import { Experience, ExperienceCategory } from '../../domain/entities/Experience';

export class ExperienceServiceImpl implements ExperienceService {
  constructor(private experienceRepository: ExperienceRepository) {}

  async getExperiences(): Promise<Experience[]> {
    return this.experienceRepository.getExperiences();
  }

  async getCurrentExperience(): Promise<Experience | null> {
    return this.experienceRepository.getCurrentExperience();
  }

  async getExperiencesByType(type: string): Promise<Experience[]> {
    return this.experienceRepository.getExperiencesByType(type);
  }

  async getExperienceById(id: string): Promise<Experience | null> {
    return this.experienceRepository.getExperienceById(id);
  }

  async getExperienceCategories(): Promise<ExperienceCategory[]> {
    return this.experienceRepository.getExperienceCategories();
  }
} 