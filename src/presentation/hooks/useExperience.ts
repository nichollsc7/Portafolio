import { useState, useEffect } from 'react';
import { Experience, ExperienceCategory } from '../../domain/entities/Experience';
import { ExperienceServiceImpl } from '../../application/services/ExperienceServiceImpl';
import { ExperienceRepositoryImpl } from '../../infrastructure/repositories/ExperienceRepositoryImpl';

const experienceRepository = new ExperienceRepositoryImpl();
const experienceService = new ExperienceServiceImpl(experienceRepository);

export const useExperience = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [categories, setCategories] = useState<ExperienceCategory[]>([]);
  const [currentExperience, setCurrentExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadExperienceData = async () => {
      try {
        setLoading(true);
        const [experiencesData, categoriesData, currentExp] = await Promise.all([
          experienceService.getExperiences(),
          experienceService.getExperienceCategories(),
          experienceService.getCurrentExperience()
        ]);
        
        setExperiences(experiencesData);
        setCategories(categoriesData);
        setCurrentExperience(currentExp);
        setError(null);
      } catch (err) {
        setError('Error al cargar las experiencias laborales');
        console.error('Error loading experience data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadExperienceData();
  }, []);

  const getExperiencesByType = async (type: string) => {
    try {
      return await experienceService.getExperiencesByType(type);
    } catch (err) {
      console.error('Error getting experiences by type:', err);
      return [];
    }
  };

  return {
    experiences,
    categories,
    currentExperience,
    loading,
    error,
    getExperiencesByType
  };
}; 